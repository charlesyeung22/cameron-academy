import { useState, type FormEvent } from 'react';
import { Plus, Star } from 'lucide-react';
import { avatars } from '../data/curriculum';
import { audio } from '../lib/audio';
import { useApp } from '../state/AppState';
import { AvatarPicker, Sheet } from '../components/ui';

export function Profiles() {
  const { profiles, selectProfile, createProfile, navigate } = useApp();
  const [creating, setCreating] = useState(profiles.length === 0);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(avatars[0]!);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    audio.tap();
    createProfile(name, avatar);
    setName('');
    setCreating(false);
  };

  return (
    <main className="page anim-screen flex min-h-dvh flex-col">
      <div className="flex flex-1 flex-col justify-center">
        <h1 className="h-display mb-2 text-center text-[clamp(2rem,5vw,2.75rem)]">Who’s learning today?</h1>
        <p className="mb-10 text-center text-ink-2">Tap your name to jump in.</p>

        <ul className="mx-auto grid w-full max-w-[880px] grid-cols-2 gap-4 md:grid-cols-4">
          {profiles.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  audio.tap();
                  selectProfile(p.id);
                }}
                className="card pressable lift flex w-full flex-col items-center gap-3 px-4 py-7"
              >
                <span className="grid size-20 place-items-center rounded-full bg-sunken text-5xl" aria-hidden>
                  {p.avatar}
                </span>
                <span className="w-full truncate text-lg font-extrabold">{p.name}</span>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-ink-2">
                  <Star size={15} className="text-star" fill="currentColor" aria-hidden />
                  {p.totalStars} stars
                </span>
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                audio.tap();
                setCreating(true);
              }}
              className="pressable flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 rounded-[16px] border-2 border-dashed border-hairline px-4 text-ink-2"
            >
              <span className="grid size-14 place-items-center rounded-full bg-sunken">
                <Plus size={26} strokeWidth={2.25} aria-hidden />
              </span>
              <span className="font-extrabold">Add learner</span>
            </button>
          </li>
        </ul>
      </div>

      <footer className="mt-10 text-center">
        <button type="button" onClick={() => navigate({ name: 'welcome' })} className="min-h-12 px-4 text-sm font-bold text-ink-2 underline-offset-4 hover:underline">
          A note from Dad
        </button>
      </footer>

      <Sheet open={creating} onClose={() => setCreating(false)} title="New learner">
        <form onSubmit={submit}>
          <label htmlFor="learner-name" className="mb-2 block font-bold">
            What’s your name?
          </label>
          <input
            id="learner-name"
            className="field mb-6"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
            autoComplete="off"
            autoCapitalize="words"
            enterKeyHint="done"
            placeholder="Cameron"
          />
          <p className="mb-2 font-bold">Pick a buddy</p>
          <div className="mb-8">
            <AvatarPicker value={avatar} options={avatars} onChange={setAvatar} />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setCreating(false)} className="btn btn-secondary pressable flex-1">
              Cancel
            </button>
            <button type="submit" disabled={!name.trim()} className="btn btn-primary pressable flex-[2]">
              Add {name.trim() || 'learner'}
            </button>
          </div>
        </form>
      </Sheet>
    </main>
  );
}
