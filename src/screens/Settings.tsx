import { useState, type ReactNode } from 'react';
import { Pencil } from 'lucide-react';
import { achievements, avatars, modules, subjects } from '../data/curriculum';
import { audio } from '../lib/audio';
import { completedCount, emptyStats, liveStreak } from '../lib/progress';
import { useApp, useProfile } from '../state/AppState';
import { AvatarPicker, ConfirmButton, ProgressBar, Segmented, Sheet, SubjectTile, Toggle, TopBar } from '../components/ui';
import { AchievementIcon } from '../components/AchievementIcon';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="eyebrow mb-3">{title}</h2>
      {children}
    </section>
  );
}

export function Settings() {
  const { navigate, settings, updateSettings, updateProfile, deleteProfile, selectProfile } = useApp();
  const p = useProfile();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(p.name);
  const [avatar, setAvatar] = useState(p.avatar);

  const stats = [
    { label: 'Stars', value: p.totalStars },
    { label: 'XP', value: p.totalXP },
    { label: 'Day streak', value: liveStreak(p) },
    { label: 'Best run', value: p.bestRun },
  ];

  return (
    <main className="page anim-screen">
      <TopBar onBack={() => navigate({ name: 'hub' })} backLabel="Home" />
      <div className="mx-auto max-w-[760px]">
        <div className="mb-8 flex items-center gap-4">
          <span className="grid size-20 place-items-center rounded-full bg-surface text-5xl shadow-1" aria-hidden>
            {p.avatar}
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="h-display truncate text-[clamp(1.875rem,4vw,2.25rem)]">{p.name}</h1>
            <p className="text-ink-2">Progress and settings</p>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.tap();
              setName(p.name);
              setAvatar(p.avatar);
              setEditing(true);
            }}
            className="btn btn-secondary btn-sm pressable"
          >
            <Pencil size={18} aria-hidden /> Edit
          </button>
        </div>

        <dl className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-5">
              <dt className="text-sm font-bold text-ink-2">{s.label}</dt>
              <dd className="text-3xl font-extrabold tabular-nums tracking-tight">{s.value}</dd>
            </div>
          ))}
        </dl>

        <Section title="Subjects">
          <ul className="card divide-y divide-hairline">
            {subjects.map((s) => {
              const st = p.stats[s.id];
              const done = completedCount(p, s.id);
              const acc = st.answered ? Math.round((st.correct / st.answered) * 100) : null;
              return (
                <li key={s.id} className="flex items-center gap-4 p-5">
                  <SubjectTile subject={s.id} color={s.color} size={44} />
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="font-extrabold">{s.name}</span>
                      <span className="text-sm font-bold text-ink-2">
                        {done} of {modules[s.id].length} lessons{acc !== null && ` · ${acc}% right`}
                      </span>
                    </div>
                    <ProgressBar value={done / modules[s.id].length} color={s.color} label={`${s.name} progress`} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section title="Badges">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {achievements.map((a) => {
              const earned = p.achievements.includes(a.id);
              return (
                <li key={a.id} className={`card flex flex-col items-center gap-2 p-5 text-center ${earned ? '' : 'opacity-60'}`}>
                  <AchievementIcon icon={a.icon} earned={earned} />
                  <p className="font-extrabold leading-tight">{a.name}</p>
                  <p className="text-xs text-ink-2">{earned ? 'Earned' : a.how}</p>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section title="Sound and display">
          <div className="card divide-y divide-hairline px-5">
            <Toggle label="Music" checked={settings.music} onChange={(v) => updateSettings({ music: v })} />
            <Toggle label="Sound effects" checked={settings.sfx} onChange={(v) => updateSettings({ sfx: v })} />
            <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-bold">Animations</p>
                <p className="text-sm text-ink-2">“Calm” turns off movement and confetti.</p>
              </div>
              <Segmented
                label="Animations"
                value={settings.motion}
                onChange={(v) => updateSettings({ motion: v })}
                options={[
                  { value: 'system', label: 'Normal' },
                  { value: 'reduced', label: 'Calm' },
                ]}
              />
            </div>
            <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
              <p className="font-bold">Text size</p>
              <Segmented
                label="Text size"
                value={settings.textSize}
                onChange={(v) => updateSettings({ textSize: v })}
                options={[
                  { value: 'normal', label: 'Normal' },
                  { value: 'large', label: 'Large' },
                ]}
              />
            </div>
          </div>
        </Section>

        <Section title="For grown-ups">
          <div className="card flex flex-col gap-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold">Reset progress</p>
                <p className="text-sm text-ink-2">Clears stars, XP and badges for {p.name}.</p>
              </div>
              <ConfirmButton
                label="Reset"
                confirmLabel="Tap again to reset"
                onConfirm={() =>
                  updateProfile({
                    ...p,
                    totalStars: 0,
                    totalXP: 0,
                    bestRun: 0,
                    rapidBest: 0,
                    achievements: [],
                    modules: {},
                    stats: emptyStats(),
                    streak: { count: 0, lastDate: null },
                    lastModule: null,
                  })
                }
              />
            </div>
            <div className="h-px bg-hairline" />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold">Remove learner</p>
                <p className="text-sm text-ink-2">Deletes {p.name} from this iPad.</p>
              </div>
              <ConfirmButton
                label="Remove"
                confirmLabel="Tap again to remove"
                onConfirm={() => {
                  deleteProfile(p.id);
                  selectProfile(null);
                }}
              />
            </div>
          </div>
        </Section>
      </div>

      <Sheet open={editing} onClose={() => setEditing(false)} title="Edit learner">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            audio.tap();
            updateProfile({ ...p, name: name.trim(), avatar });
            setEditing(false);
          }}
        >
          <label htmlFor="edit-name" className="mb-2 block font-bold">
            Name
          </label>
          <input id="edit-name" className="field mb-6" value={name} onChange={(e) => setName(e.target.value)} maxLength={20} autoComplete="off" />
          <p className="mb-2 font-bold">Buddy</p>
          <div className="mb-8">
            <AvatarPicker value={avatar} options={avatars} onChange={setAvatar} />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setEditing(false)} className="btn btn-secondary pressable flex-1">
              Cancel
            </button>
            <button type="submit" disabled={!name.trim()} className="btn btn-primary pressable flex-[2]">
              Save
            </button>
          </div>
        </form>
      </Sheet>
    </main>
  );
}
