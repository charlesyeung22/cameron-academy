import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Lightbulb, RotateCcw, X } from 'lucide-react';
import { questionBank } from '../data/questions';
import { moduleInfo, subjectById } from '../data/curriculum';
import { audio } from '../lib/audio';
import { generateRapidMath } from '../lib/rapidMath';
import { advance, answer, createSession, currentItem, isFinished, starsFor, XP_FIRST_TRY, XP_RETRY, type Session } from '../lib/session';
import { useApp } from '../state/AppState';
import { ProgressBar, Sheet } from '../components/ui';
import { QuestionPicture, preloadAnimalPhoto } from '../components/QuestionPicture';
import type { SubjectId } from '../types';
import { pick } from '../lib/random';

type Props = { mode: 'module'; subject: SubjectId; moduleId: string } | { mode: 'rapid' };

// Growth-mindset language: praise effort and strategy, never "wrong" or "fail".
const PRAISE = ['Yes, that’s it!', 'Great thinking!', 'You got it!', 'Super brain!', 'Nailed it!'];
const ENCOURAGE = ['Good try!', 'Almost!', 'Nice effort!', 'Mistakes help your brain grow.'];

export function Quiz(props: Props) {
  const { navigate, finishSession } = useApp();
  const isRapid = props.mode === 'rapid';
  const subject = props.mode === 'module' ? props.subject : null;
  const moduleId = props.mode === 'module' ? props.moduleId : null;

  const [session, setSession] = useState<Session>(() =>
    createSession(isRapid ? generateRapidMath(15) : (questionBank[subject!][moduleId!] ?? [])),
  );
  const [leaving, setLeaving] = useState(false);
  const continueRef = useRef<HTMLButtonElement>(null);
  const reported = useRef(false);

  const item = currentItem(session);
  const answered = session.selected !== null;
  const correct = answered && session.selected === item?.question.ans;
  const color = subject ? subjectById[subject].color : 'var(--accent)';
  const title = isRapid ? 'Rapid Math' : moduleInfo[moduleId!]?.title;
  const message = useMemo(() => (correct ? pick(PRAISE) : pick(ENCOURAGE)), [correct, session.index, answered]); // eslint-disable-line react-hooks/exhaustive-deps

  // Warm the next animal photos so they appear instantly.
  useEffect(() => {
    for (let i = 1; i <= 2; i++) preloadAnimalPhoto(session.items[session.index + i]?.question.pic);
  }, [session.index, session.items]);

  // Finished: hand the result to the app.
  useEffect(() => {
    if (!isFinished(session) || session.items.length === 0 || reported.current) return;
    reported.current = true;
    audio.complete();
    finishSession({
      kind: isRapid ? 'rapid' : 'module',
      subject: subject ?? undefined,
      moduleId: moduleId ?? undefined,
      firstTryCorrect: session.firstTryCorrect,
      total: session.uniqueCount,
      answered: session.answered,
      correctAnswers: session.firstTryCorrect + session.retryCorrect,
      bestRun: session.bestRun,
      xp: session.xp,
      stars: starsFor(session.firstTryCorrect, session.uniqueCount),
    });
  }, [session, finishSession, isRapid, subject, moduleId]);

  useEffect(() => {
    if (answered) continueRef.current?.focus({ preventScroll: true });
  }, [answered]);

  const choose = (opt: string) => {
    if (!item || answered) return;
    if (opt === item.question.ans) audio.correct();
    else audio.wrong();
    setSession((s) => answer(s, opt));
  };
  const next = () => {
    audio.tap();
    setSession(advance);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard: 1-4 or A-D to answer, Enter to continue.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (leaving || !item) return;
      if (answered) {
        if (e.key === 'Enter' && document.activeElement !== continueRef.current) next();
        return;
      }
      const idx = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      const opt = item.options[idx];
      if (opt !== undefined && e.key.length === 1) choose(opt);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!item) return null;

  const total = session.items.length;
  const longOptions = item.options.some((o) => o.length > 22);
  const exit = () => (isRapid ? navigate({ name: 'hub' }) : navigate({ name: 'modules', subject: subject! }));

  return (
    <main className="page" style={{ paddingBottom: answered ? 280 : undefined }}>
      <header className="mx-auto mb-6 flex max-w-[760px] items-center gap-4">
        <button
          type="button"
          onClick={() => {
            audio.tap();
            if (session.answered === 0) exit();
            else setLeaving(true);
          }}
          className="btn btn-secondary btn-icon pressable shrink-0"
          aria-label="Leave lesson"
        >
          <X size={22} strokeWidth={2.25} aria-hidden />
        </button>
        <div className="min-w-0 flex-1">
          <p className="mb-1.5 truncate text-sm font-bold text-ink-2">{title}</p>
          <ProgressBar value={session.index / total} color={color} height={10} label="Lesson progress" />
        </div>
        <span className="shrink-0 text-sm font-extrabold tabular-nums text-ink-2" aria-label={`Question ${session.index + 1} of ${total}`}>
          {session.index + 1} / {total}
        </span>
      </header>

      <div key={`${session.index}-${item.question.id}`} className="anim-rise mx-auto max-w-[760px]">
        {item.retry && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-gentle-soft px-3 py-1.5 text-sm font-bold text-gentle">
            <RotateCcw size={16} aria-hidden /> Let’s try this one again
          </p>
        )}

        {item.question.pic && (
          <div className="mb-5">
            <QuestionPicture pic={item.question.pic} />
          </div>
        )}

        {item.question.ctx && (
          <aside className="mb-6 flex gap-3 rounded-[16px] bg-surface p-5 shadow-1" aria-label="Quick tip">
            <Lightbulb size={22} className="mt-0.5 shrink-0 text-star" aria-hidden />
            <p className="text-[1.0625rem] leading-relaxed">{item.question.ctx}</p>
          </aside>
        )}

        <h1 className={`mb-6 font-extrabold tracking-tight ${isRapid ? 'text-center text-[clamp(2.25rem,7vw,3.5rem)]' : 'text-[clamp(1.375rem,3vw,1.75rem)] leading-snug'}`}>
          {item.question.q}
        </h1>

        <div className={`grid gap-3 ${longOptions ? 'grid-cols-1' : 'grid-cols-2'}`} role="group" aria-label="Answers">
          {item.options.map((opt, i) => {
            const isAns = opt === item.question.ans;
            const isPicked = opt === session.selected;
            let tone = 'bg-surface shadow-1';
            let badge = 'bg-sunken text-ink-2';
            let extra = '';
            if (answered && isAns) {
              tone = 'bg-success-soft ring-2 ring-success';
              badge = 'bg-success text-white';
              extra = isPicked ? 'anim-pop' : '';
            } else if (answered && isPicked) {
              tone = 'bg-gentle-soft ring-2 ring-gentle';
              badge = 'bg-gentle text-white';
              extra = 'anim-nudge';
            } else if (answered) {
              tone = 'bg-surface opacity-50';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => choose(opt)}
                className={`pressable flex min-h-[72px] items-center gap-4 rounded-[16px] px-5 py-4 text-left disabled:cursor-default ${tone} ${extra}`}
              >
                <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-extrabold ${badge}`} aria-hidden>
                  {answered && isAns ? <Check size={18} strokeWidth={3} /> : answered && isPicked ? <X size={18} strokeWidth={3} /> : String.fromCharCode(65 + i)}
                </span>
                <span className={`font-bold ${isRapid ? 'text-2xl tabular-nums' : 'text-lg leading-snug'}`}>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="sr-only">
        {answered && (correct ? `Correct. ${item.question.exp}` : `The answer is ${item.question.ans}. ${item.question.exp}`)}
      </div>

      {answered && (
        <div className="anim-sheet fixed inset-x-0 bottom-0 z-30 rounded-t-[24px] bg-surface" style={{ boxShadow: 'var(--shadow-sheet)', paddingBottom: 'max(20px, env(safe-area-inset-bottom))' }}>
          <div className="px-5 pt-5 md:px-10">
          <div className="mx-auto flex max-w-[760px] flex-col gap-4 md:flex-row md:items-end">
            <div className="min-w-0 flex-1">
              <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-extrabold ${correct ? 'text-success' : 'text-gentle'}`}>
                {message}
                {correct && (
                  <span className="rounded-full bg-success-soft px-2.5 py-0.5 text-sm text-success">+{item.retry ? XP_RETRY : XP_FIRST_TRY} XP</span>
                )}
              </p>
              {!correct && (
                <p className="mt-1 font-bold">
                  The answer is <span className="text-success">{item.question.ans}</span>
                </p>
              )}
              <p className="mt-1 text-ink-2">{item.question.exp}</p>
              {!correct && !item.retry && <p className="mt-1 text-sm font-bold text-ink-3">You’ll get another go at this one soon.</p>}
            </div>
            <button ref={continueRef} type="button" onClick={next} className="btn btn-primary pressable w-full md:w-auto">
              Continue
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden />
            </button>
          </div>
          </div>
        </div>
      )}

      <Sheet open={leaving} onClose={() => setLeaving(false)} title="Leave this lesson?">
        <p className="mb-8 text-ink-2">Your answers in this lesson won’t be saved. You can start it again any time.</p>
        <div className="flex gap-3">
          <button type="button" onClick={exit} className="btn btn-secondary pressable flex-1">
            Leave
          </button>
          <button type="button" onClick={() => setLeaving(false)} className="btn btn-primary pressable flex-[2]">
            Keep going
          </button>
        </div>
      </Sheet>
    </main>
  );
}
