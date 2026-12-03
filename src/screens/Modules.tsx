import { moduleInfo, modules, subjectById } from '../data/curriculum';
import { audio } from '../lib/audio';
import { completedCount, suggestedModule } from '../lib/progress';
import { useApp, useProfile } from '../state/AppState';
import { IconTile, ProgressBar, Stars, SubjectTile, TopBar } from '../components/ui';
import type { SubjectId } from '../types';

export function Modules({ subject }: { subject: SubjectId }) {
  const { navigate } = useApp();
  const p = useProfile();
  const s = subjectById[subject];
  const list = modules[subject];
  const done = completedCount(p, subject);
  const starsEarned = list.reduce((n, m) => n + (p.modules[m]?.stars ?? 0), 0);
  const suggestion = suggestedModule(p);
  const upNext = suggestion?.subject === subject ? suggestion.moduleId : list.find((m) => !p.modules[m]?.stars);

  return (
    <main className="page anim-screen">
      <TopBar onBack={() => navigate({ name: 'hub' })} backLabel="Home" />

      <section className="mb-8 flex flex-wrap items-center gap-5">
        <SubjectTile subject={subject} color={s.color} size={64} />
        <div className="min-w-[200px] flex-1">
          <h1 className="h-display text-[clamp(1.875rem,4vw,2.25rem)]">{s.name}</h1>
          <p className="text-ink-2">Pick any lesson. Do them in any order.</p>
        </div>
        <div className="w-full sm:w-64">
          <div className="mb-2 flex justify-between text-sm font-bold text-ink-2">
            <span>
              {done} of {list.length} done
            </span>
            <span>{starsEarned} / {list.length * 3} stars</span>
          </div>
          <ProgressBar value={done / list.length} color={s.color} label={`${s.name} lessons done`} />
        </div>
      </section>

      <ul className="grid gap-3 md:grid-cols-2">
        {list.map((mid, i) => {
          const info = moduleInfo[mid]!;
          const progress = p.modules[mid];
          const isNext = mid === upNext;
          return (
            <li key={mid} className="min-w-0">
              <button
                type="button"
                onClick={() => {
                  audio.tap();
                  navigate({ name: 'quiz', subject, moduleId: mid, key: Date.now() });
                }}
                className={`card pressable lift flex w-full items-center gap-4 p-4 text-left ${isNext ? 'ring-[1.5px] ring-ink' : ''}`}
              >
                <IconTile color={s.color} size={56}>
                  <span className="text-[28px]">{info.icon}</span>
                </IconTile>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold tracking-wide text-ink-2 uppercase">
                    Lesson {i + 1}
                    {isNext && <span className="text-accent"> · Up next</span>}
                  </p>
                  <p className="text-[1.0625rem] font-extrabold leading-snug tracking-tight">{info.title}</p>
                  <p className="truncate text-sm text-ink-2">{info.desc}</p>
                </div>
                <div className="shrink-0">
                  {progress?.stars ? <Stars count={progress.stars} /> : <span className="text-sm font-bold text-ink-3">New</span>}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
