import { ArrowRight, Flame, Settings as SettingsIcon, Star, Users } from 'lucide-react';
import { moduleInfo, modules, subjectById, subjects } from '../data/curriculum';
import { audio } from '../lib/audio';
import { completedCount, liveStreak, suggestedModule } from '../lib/progress';
import { useApp, useProfile } from '../state/AppState';
import { IconTile, ProgressBar, SubjectTile } from '../components/ui';

export function Hub() {
  const { navigate, selectProfile } = useApp();
  const p = useProfile();
  const streak = liveStreak(p);
  const next = suggestedModule(p);
  const go = (fn: () => void) => () => {
    audio.tap();
    fn();
  };

  return (
    <main className="page anim-screen">
      <header className="mb-8 flex flex-wrap items-center gap-4">
        <span className="grid size-14 place-items-center rounded-full bg-surface text-3xl shadow-1" aria-hidden>
          {p.avatar}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="h-display truncate text-[clamp(1.75rem,4vw,2.25rem)]">Hi, {p.name}</h1>
        </div>
        <div className="flex basis-full items-center gap-2 sm:basis-auto">
          <span className="pill" aria-label={`${streak} day streak`}>
            <Flame size={18} className={streak ? 'text-accent' : 'text-ink-3'} fill={streak ? 'currentColor' : 'none'} aria-hidden />
            {streak}
          </span>
          <span className="pill" aria-label={`${p.totalStars} stars`}>
            <Star size={18} className="text-star" fill="currentColor" aria-hidden />
            {p.totalStars}
          </span>
          <button type="button" onClick={go(() => navigate({ name: 'settings' }))} className="btn btn-secondary btn-icon pressable" aria-label="Progress and settings">
            <SettingsIcon size={22} aria-hidden />
          </button>
          <button type="button" onClick={go(() => selectProfile(null))} className="btn btn-secondary btn-icon pressable" aria-label="Switch learner">
            <Users size={22} aria-hidden />
          </button>
        </div>
      </header>

      <div className="mb-10 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        {next ? (
          <section className="card flex flex-col gap-5 p-6" aria-labelledby="next-title">
            <p className="eyebrow">Up next</p>
            <div className="flex items-center gap-4">
              <IconTile color={subjectById[next.subject].color} size={64}>
                <span className="text-3xl">{moduleInfo[next.moduleId]?.icon}</span>
              </IconTile>
              <div className="min-w-0">
                <h2 id="next-title" className="text-2xl font-extrabold tracking-tight">
                  {moduleInfo[next.moduleId]?.title}
                </h2>
                <p className="text-ink-2">
                  {subjectById[next.subject].name} · Lesson {modules[next.subject].indexOf(next.moduleId) + 1}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={go(() => navigate({ name: 'quiz', subject: next.subject, moduleId: next.moduleId, key: Date.now() }))}
              className="btn btn-primary pressable self-start"
            >
              Start lesson
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden />
            </button>
          </section>
        ) : (
          <section className="card flex flex-col justify-center gap-2 p-6">
            <p className="eyebrow">Ready when you are</p>
            <h2 className="text-2xl font-extrabold tracking-tight">Pick any subject to begin</h2>
            <p className="text-ink-2">Each lesson is about 10 questions, with a tip before every one.</p>
          </section>
        )}

        <button type="button" onClick={go(() => navigate({ name: 'rapid', key: Date.now() }))} className="card pressable lift flex flex-col gap-4 p-6 text-left">
          <SubjectTile subject="rapid" color="var(--accent)" size={52} />
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">Rapid Math</h2>
            <p className="text-ink-2">15 quick sums: add, take away and times.</p>
          </div>
          <p className="mt-auto text-sm font-bold text-ink-2">{p.rapidBest ? `Your best: ${p.rapidBest} of 15` : 'Set your first score'}</p>
        </button>
      </div>

      <h2 className="eyebrow mb-4">Subjects</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {subjects.map((s) => {
          const done = completedCount(p, s.id);
          const total = modules[s.id].length;
          return (
            <li key={s.id} className="min-w-0">
              <button type="button" onClick={go(() => navigate({ name: 'modules', subject: s.id }))} className="card pressable lift flex w-full flex-col gap-5 p-6 text-left">
                <div className="flex items-center gap-4">
                  <SubjectTile subject={s.id} color={s.color} />
                  <div className="min-w-0">
                    <h3 className="text-xl font-extrabold tracking-tight">{s.name}</h3>
                    <p className="text-ink-2">{s.blurb}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ProgressBar value={done / total} color={s.color} label={`${s.name} progress`} />
                  <span className="shrink-0 text-sm font-bold tabular-nums text-ink-2">
                    {done} of {total}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
