import { ArrowRight } from 'lucide-react';
import { subjects, modules } from '../data/curriculum';
import { audio } from '../lib/audio';
import { useApp } from '../state/AppState';
import { SubjectTile } from '../components/ui';

export function Welcome() {
  const { navigate, profiles } = useApp();
  const start = () => {
    audio.tap();
    navigate({ name: 'profiles' });
  };
  return (
    <main className="page anim-screen flex min-h-dvh flex-col justify-center">
      <div className="mx-auto w-full max-w-[720px]">
        <p className="eyebrow mb-4">Ontario · Grade 2 and 3</p>
        <h1 className="h-display mb-5 text-[clamp(2.5rem,7vw,4rem)]">
          Every question
          <br />
          plants a seed.
        </h1>
        <p className="mb-10 max-w-[520px] text-lg text-ink-2 md:text-xl">
          Math, reading, science and animals, with a quick tip before every question. Made by Dad, just for you, Cameron.
        </p>
        <button type="button" onClick={start} className="btn btn-primary pressable mb-14 px-10 text-lg">
          {profiles.length ? 'Choose your learner' : "Let's start"}
          <ArrowRight size={22} strokeWidth={2.5} aria-hidden />
        </button>

        <ul className="mb-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {subjects.map((s) => (
            <li key={s.id} className="card flex items-center gap-3 p-4">
              <SubjectTile subject={s.id} color={s.color} size={44} />
              <div className="min-w-0">
                <p className="font-extrabold leading-tight">{s.name}</p>
                <p className="text-sm text-ink-2">{modules[s.id].length} lessons</p>
              </div>
            </li>
          ))}
        </ul>

        <figure className="m-0 border-l-[3px] border-accent pl-5">
          <blockquote className="m-0 text-lg font-semibold italic text-ink md:text-xl">
            “The best thing a parent can give a child is not answers. It’s the joy of figuring things out for themselves.”
          </blockquote>
          <figcaption className="mt-3 text-sm font-bold text-ink-2">Dad</figcaption>
        </figure>
      </div>
    </main>
  );
}
