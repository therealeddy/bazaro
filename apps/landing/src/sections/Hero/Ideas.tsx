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

import { cn } from '@bazaro/ui';

import { delay, hoverLift, type Tone, tones } from '../../utils';
import { content, type Idea } from './content';

const ideaIcons: Record<Idea['id'], { icon: LucideIcon; tone: Tone }> = {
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
  const { title, items, more } = content.ideas;

  return (
    <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:gap-8">
      <p
        className="shrink-0 text-sm text-muted in-view:motion-safe:animate-fade-up"
        style={ideaDelay(0)}
      >
        {title}
      </p>
      <ul className="flex flex-wrap gap-2">
        {items.map((idea, index) => {
          const { icon: Icon, tone } = ideaIcons[idea.id];
          return (
            <li
              key={idea.id}
              className={cn(chip, 'border-line bg-surface')}
              style={ideaDelay(index + 1)}
            >
              <Icon aria-hidden className={cn('size-4', tones[tone].text)} />
              {idea.label}
            </li>
          );
        })}
        <li
          className={cn(chip, 'border-dashed border-line text-muted')}
          style={ideaDelay(items.length + 1)}
        >
          <Plus aria-hidden className="size-4" />
          {more}
        </li>
      </ul>
    </div>
  );
}
