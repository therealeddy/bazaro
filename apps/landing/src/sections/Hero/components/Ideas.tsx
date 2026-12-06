import {
  AppWindow,
  AudioLines,
  BookOpen,
  LayoutTemplate,
  type LucideIcon,
  Plus,
  Sheet,
  SlidersHorizontal,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import { cn } from '@bazaro/ui';

import type { Messages } from '../../../i18n';
import { delay, hoverLift, type Tone, tones } from '../../../utils';

type IdeaId = keyof Messages['Hero']['ideas']['items'];

const IDEAS: IdeaId[] = ['ebooks', 'executables', 'templates', 'presets', 'sounds', 'spreadsheets'];

const ideaIcons: Record<IdeaId, { icon: LucideIcon; tone: Tone }> = {
  ebooks: { icon: BookOpen, tone: 'info' },
  executables: { icon: AppWindow, tone: 'primary' },
  templates: { icon: LayoutTemplate, tone: 'success' },
  presets: { icon: SlidersHorizontal, tone: 'warning' },
  sounds: { icon: AudioLines, tone: 'danger' },
  spreadsheets: { icon: Sheet, tone: 'success' },
};

const TIMING = { start: 850, step: 50 };

const chip = cn(
  'flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium in-view:motion-safe:animate-fade-up',
  hoverLift,
);

const ideaDelay = (position: number) => delay(TIMING.start + position * TIMING.step);

export function Ideas() {
  const t = useTranslations('Hero.ideas');

  return (
    <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-8">
      <p
        className="shrink-0 text-sm text-muted in-view:motion-safe:animate-fade-up"
        style={ideaDelay(0)}
      >
        {t('title')}
      </p>
      <ul className="flex flex-wrap gap-2">
        {IDEAS.map((id, index) => {
          const { icon: Icon, tone } = ideaIcons[id];
          return (
            <li
              key={id}
              className={cn(chip, 'border-line bg-surface')}
              style={ideaDelay(index + 1)}
            >
              <Icon aria-hidden className={cn('size-4', tones[tone].text)} />
              {t(`items.${id}`)}
            </li>
          );
        })}
        <li
          className={cn(chip, 'border-dashed border-line text-muted')}
          style={ideaDelay(IDEAS.length + 1)}
        >
          <Plus aria-hidden className="size-4" />
          {t('more')}
        </li>
      </ul>
    </div>
  );
}
