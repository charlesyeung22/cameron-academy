import { BookOpen, Calculator, Crown, Flame, FlaskConical, PawPrint, Star, Zap, type LucideIcon } from 'lucide-react';
import type { Achievement } from '../data/curriculum';

const icons: Record<Achievement['icon'], LucideIcon> = {
  star: Star,
  flame: Flame,
  zap: Zap,
  calculator: Calculator,
  book: BookOpen,
  flask: FlaskConical,
  paw: PawPrint,
  crown: Crown,
};

export function AchievementIcon({ icon, earned, size = 56 }: { icon: Achievement['icon']; earned: boolean; size?: number }) {
  const Icon = icons[icon];
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full ${earned ? 'bg-accent-soft text-accent' : 'bg-sunken text-ink-3'}`}
      style={{ width: size, height: size }}
    >
      <Icon size={Math.round(size * 0.45)} strokeWidth={2} />
    </span>
  );
}
