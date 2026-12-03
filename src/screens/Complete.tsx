import { ArrowRight, RotateCcw } from 'lucide-react';
import { achievements, moduleInfo, modules } from '../data/curriculum';
import { audio } from '../lib/audio';
import type { Outcome, SessionResult } from '../lib/progress';
import { useApp, useProfile } from '../state/AppState';
import { Stars } from '../components/ui';
import { Confetti } from '../components/Confetti';
import { AchievementIcon } from '../components/AchievementIcon';

function headline(r: SessionResult): string {
  const acc = r.total ? r.firstTryCorrect / r.total : 0;
  if (acc === 1) return 'Perfect!';
  if (acc >= 0.8) return 'Amazing work!';
  if (acc >= 0.6) return 'You’re getting stronger!';
  return 'Great practice!';
}

export function Complete({ result, outcome }: { result: SessionResult; outcome: Omit<Outcome, 'profile'> }) {
  const { navigate } = useApp();
  const p = useProfile();
  const isRapid = result.kind === 'rapid';
  const subject = result.subject;
  const list = subject ? modules[subject] : [];
  const nextModule = subject ? list.slice(list.indexOf(result.moduleId!) + 1).find((m) => !p.modules[m]?.stars) : undefined;
  const newBadges = achievements.filter((a) => outcome.newAchievements.includes(a.id));

  const go = (fn: () => void) => () => {
    audio.tap();
    fn();
  };
  const again = () =>
    isRapid ? navigate({ name: 'rapid', key: Date.now() }) : navigate({ name: 'quiz', subject: subject!, moduleId: result.moduleId!, key: Date.now() });

  return (
    <main className="page anim-screen flex min-h-dvh flex-col items-center justify-center text-center">
      <Confetti />
      <div className="w-full max-w-[520px]">
        <p className="eyebrow mb-3">{isRapid ? 'Rapid Math' : moduleInfo[result.moduleId!]?.title}</p>
        <h1 className="h-display mb-6 text-[clamp(2.25rem,6vw,3.25rem)]">{headline(result)}</h1>

        <div className="card mb-6 p-7">
          {isRapid ? (
            <p className="mb-1 text-6xl font-extrabold tabular-nums tracking-tight">
              {result.firstTryCorrect}
              <span className="text-3xl text-ink-3"> / {result.total}</span>
            </p>
          ) : (
            <div className="anim-pop mb-3 flex justify-center">
              <Stars count={result.stars} size={48} />
            </div>
          )}
          {outcome.improved && <p className="mb-2 font-extrabold text-accent">{isRapid ? 'New best score!' : 'New best!'}</p>}
          <dl className="mt-5 grid grid-cols-3 divide-x divide-hairline">
            <div>
              <dt className="text-sm font-bold text-ink-2">Right first try</dt>
              <dd className="text-2xl font-extrabold tabular-nums">
                {result.firstTryCorrect}/{result.total}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-ink-2">XP earned</dt>
              <dd className="text-2xl font-extrabold tabular-nums">+{result.xp}</dd>
            </div>
            <div>
              <dt className="text-sm font-bold text-ink-2">Best streak</dt>
              <dd className="text-2xl font-extrabold tabular-nums">{result.bestRun}</dd>
            </div>
          </dl>
        </div>

        {newBadges.length > 0 && (
          <ul className="mb-6 flex flex-col gap-3">
            {newBadges.map((a) => (
              <li key={a.id} className="card anim-rise flex items-center gap-4 p-4 text-left">
                <AchievementIcon icon={a.icon} earned size={48} />
                <div>
                  <p className="text-sm font-bold text-accent">New badge</p>
                  <p className="font-extrabold">{a.name}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          {isRapid ? (
            <>
              <button type="button" onClick={go(() => navigate({ name: 'hub' }))} className="btn btn-secondary pressable flex-1">
                Home
              </button>
              <button type="button" onClick={go(again)} className="btn btn-primary pressable flex-[2]">
                <RotateCcw size={20} aria-hidden /> Play again
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={go(again)} className="btn btn-secondary pressable flex-1">
                <RotateCcw size={20} aria-hidden /> Try again
              </button>
              {nextModule ? (
                <button type="button" onClick={go(() => navigate({ name: 'quiz', subject: subject!, moduleId: nextModule, key: Date.now() }))} className="btn btn-primary pressable flex-[2]">
                  Next: {moduleInfo[nextModule]?.title}
                  <ArrowRight size={20} strokeWidth={2.5} aria-hidden />
                </button>
              ) : (
                <button type="button" onClick={go(() => navigate({ name: 'modules', subject: subject! }))} className="btn btn-primary pressable flex-[2]">
                  Back to lessons
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
