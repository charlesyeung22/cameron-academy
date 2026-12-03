import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface Photo {
  url: string;
  credit: string;
}

const cache = new Map<string, Promise<Photo | null>>();

/** Looks up a CC-licensed photo of the animal on iNaturalist (cached in memory and by the service worker). */
export function fetchAnimalPhoto(term: string): Promise<Photo | null> {
  let p = cache.get(term);
  if (!p) {
    p = fetch(`https://api.inaturalist.org/v1/taxa/autocomplete?q=${encodeURIComponent(term)}&per_page=1&is_active=true`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const photo = data?.results?.[0]?.default_photo;
        if (!photo?.medium_url) return null;
        const credit = String(photo.attribution ?? '')
          .replace(/^\(c\)\s*/i, '© ')
          .replace(/,.*$/, '');
        return { url: String(photo.medium_url), credit };
      })
      .catch(() => {
        cache.delete(term);
        return null;
      });
    cache.set(term, p);
  }
  return p;
}

export function preloadAnimalPhoto(pic?: string) {
  if (!pic?.startsWith('inat:')) return;
  void fetchAnimalPhoto(pic.slice(5)).then((photo) => {
    if (photo) new Image().src = photo.url;
  });
}

function AnimalPhoto({ term, alt }: { term: string; alt: string }) {
  const [state, setState] = useState<{ term: string; photo: Photo | null; done: boolean }>({ term, photo: null, done: false });
  const [loaded, setLoaded] = useState(false);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    let live = true;
    setLoaded(false);
    setBroken(false);
    void fetchAnimalPhoto(term).then((photo) => live && setState({ term, photo, done: true }));
    return () => {
      live = false;
    };
  }, [term]);

  const ready = state.term === term && state.done;
  const photo = ready ? state.photo : null;

  return (
    <figure className="m-0">
      <div className="relative mx-auto aspect-[4/3] w-full max-w-[420px] overflow-hidden rounded-[16px] bg-sunken">
        {(!ready || (photo && !loaded && !broken)) && <div className="absolute inset-0 animate-pulse bg-sunken" aria-hidden />}
        {ready && (!photo || broken) && (
          <div className="absolute inset-0 grid place-items-center text-ink-3">
            <div className="flex flex-col items-center gap-2 text-sm font-bold">
              <ImageOff size={28} aria-hidden />
              Photo needs the internet
            </div>
          </div>
        )}
        {photo && !broken && (
          <img
            src={photo.url}
            alt={alt}
            onLoad={() => setLoaded(true)}
            onError={() => setBroken(true)}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
      {photo?.credit && <figcaption className="mt-1.5 text-center text-xs text-ink-3">Photo {photo.credit} · iNaturalist</figcaption>}
    </figure>
  );
}

export function QuestionPicture({ pic }: { pic?: string }) {
  if (!pic) return null;
  if (pic.startsWith('inat:')) return <AnimalPhoto term={pic.slice(5)} alt="A photo of the animal in this question" />;
  if (pic.startsWith('http')) {
    return (
      <div className="mx-auto aspect-[4/3] w-full max-w-[420px] overflow-hidden rounded-[16px] bg-sunken">
        <img src={pic} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />
      </div>
    );
  }
  return (
    <div className="text-center text-7xl leading-none" aria-hidden>
      {pic}
    </div>
  );
}
