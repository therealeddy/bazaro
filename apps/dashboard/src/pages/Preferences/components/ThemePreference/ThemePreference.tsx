import { type LucideIcon, Moon, Sun } from 'lucide-react';
import { useTranslations } from 'use-intl';

import { type Theme, themes } from '@bazaro/ui';

import { SettingsSection } from '../../../../templates';
import { PreferenceOption } from '../PreferenceOption';
import { useThemePreference } from './ThemePreference.hook';

const themeIcons: Record<Theme, LucideIcon> = {
  light: Sun,
  dark: Moon,
};

export function ThemePreference() {
  const t = useTranslations('preferences');
  const { selectedTheme, selectTheme } = useThemePreference();

  return (
    <SettingsSection title={t('theme.title')} description={t('theme.description')}>
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">{t('theme.title')}</legend>
        {themes.map((option) => {
          const Icon = themeIcons[option];

          return (
            <PreferenceOption
              key={option}
              name="theme"
              label={t(`theme.options.${option}`)}
              icon={<Icon className="size-4.5" />}
              isSelected={selectedTheme === option}
              onSelect={() => selectTheme(option)}
            />
          );
        })}
      </fieldset>
    </SettingsSection>
  );
}
