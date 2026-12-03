import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Calculator, ChevronLeft, FlaskConical, PawPrint, Star, Zap, type LucideIcon } from 'lucide-react';
import type { SubjectId } from '../types';
import { audio } from '../lib/audio';

export const subjectIcons: Record<SubjectId | 'rapid', LucideIcon> = {
  math: Calculator,
  reading: BookOpen,
  science: FlaskConical,
  animals: PawPrint,
  rapid: Zap,
};

/** Soft tinted tile carrying a subject's colour in a small dose. */
export function IconTile({ color, size = 56, children }: { color: string; size?: number; children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center rounded-[14px]"
      style={{
        width: size,
        height: size,
        color,
        background: `linear-gradient(145deg, color-mix(in srgb, ${color} 16%, var(--surface)), color-mix(in srgb, ${color} 8%, var(--surface)))`,
      }}
    >
      {children}
    </span>
  );
}

export function SubjectTile({ subject, color, size = 56 }: { subject: SubjectId | 'rapid'; color: string; size?: number }) {
  const Icon = subjectIcons[subject];
  return (
    <IconTile color={color} size={size}>
      <Icon size={Math.round(size * 0.46)} strokeWidth={2} />
    </IconTile>
  );
}

export function ProgressBar({ value, color = 'var(--accent)', label, height = 8 }: { value: number; color?: string; label: string; height?: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className="w-full overflow-hidden rounded-full bg-sunken"
      style={{ height }}
    >
      <div className="h-full rounded-full transition-[width] duration-500 ease-out" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export function Stars({ count, max = 3, size = 18, label }: { count: number; max?: number; size?: number; label?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={label ?? `${count} of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={2}
          className={i < count ? 'text-star' : 'text-ink-3/50'}
          fill={i < count ? 'currentColor' : 'none'}
        />
      ))}
    </span>
  );
}

export function TopBar({ onBack, backLabel = 'Back', title, trailing }: { onBack?: () => void; backLabel?: string; title?: ReactNode; trailing?: ReactNode }) {
  return (
    <header className="mb-6 flex min-h-12 items-center gap-3">
      {onBack && (
        <button
          type="button"
          onClick={() => {
            audio.tap();
            onBack();
          }}
          className="btn btn-secondary btn-sm pressable -ml-1 pl-3"
        >
          <ChevronLeft size={22} strokeWidth={2.25} aria-hidden />
          {backLabel}
        </button>
      )}
      <div className="min-w-0 flex-1 truncate text-lg font-extrabold tracking-tight">{title}</div>
      {trailing && <div className="flex items-center gap-2">{trailing}</div>}
    </header>
  );
}

export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  const id = useId();
  return (
    <div className="flex min-h-16 items-center justify-between gap-4 py-3">
      <div>
        <label htmlFor={id} className="font-bold">
          {label}
        </label>
        {hint && <p className="text-sm text-ink-2">{hint}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => {
          audio.tap();
          onChange(!checked);
        }}
        className="pressable relative h-8 w-[52px] shrink-0 rounded-full"
        style={{ background: checked ? 'var(--success)' : 'var(--hairline)' }}
      >
        <span
          className="absolute top-1 left-1 size-6 rounded-full bg-white shadow transition-transform duration-200"
          style={{ transform: checked ? 'translateX(20px)' : 'none' }}
        />
      </button>
    </div>
  );
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-sunken p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => {
              audio.tap();
              onChange(o.value);
            }}
            className={`pressable min-h-11 rounded-full px-4 text-[0.9375rem] font-bold ${active ? 'bg-surface text-ink shadow-1' : 'text-ink-2'}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Bottom sheet for create, edit and confirm on touch screens. */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div className="anim-fade absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="anim-sheet relative max-h-[92dvh] w-full max-w-[560px] overflow-y-auto rounded-t-[24px] bg-surface px-6 pt-3 outline-none sm:rounded-[24px]"
        style={{ boxShadow: 'var(--shadow-sheet)', paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-hairline sm:hidden" aria-hidden />
        <h2 id={titleId} className="mb-5 text-2xl font-extrabold tracking-tight">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}

/** "Tap again to confirm" pattern instead of a browser confirm(). */
export function ConfirmButton({ label, confirmLabel, onConfirm }: { label: string; confirmLabel: string; onConfirm: () => void }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 3500);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <button
      type="button"
      onClick={() => {
        audio.tap();
        if (armed) onConfirm();
        setArmed(!armed);
      }}
      className="btn btn-sm pressable"
      style={armed ? { background: 'var(--accent)', color: 'var(--accent-ink)' } : { background: 'var(--accent-soft)', color: 'var(--accent)' }}
    >
      {armed ? confirmLabel : label}
    </button>
  );
}

export function AvatarPicker({ value, options, onChange }: { value: string; options: string[]; onChange: (a: string) => void }) {
  return (
    <div role="radiogroup" aria-label="Pick a buddy" className="grid grid-cols-6 gap-2">
      {options.map((a) => {
        const active = a === value;
        return (
          <button
            key={a}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`Buddy ${a}`}
            onClick={() => {
              audio.tap();
              onChange(a);
            }}
            className={`pressable grid aspect-square place-items-center rounded-[14px] text-3xl ${active ? 'bg-accent-soft ring-2 ring-accent' : 'bg-sunken'}`}
          >
            {a}
          </button>
        );
      })}
    </div>
  );
}
