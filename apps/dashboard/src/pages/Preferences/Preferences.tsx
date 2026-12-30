import { useTranslations } from 'use-intl';

import { SettingsPage } from '../../templates';
import { LanguagePreference, ThemePreference } from './components';

export function PreferencesPage() {
  const t = useTranslations('preferences');

  return (
    <SettingsPage title={t('title')} description={t('description')}>
      <ThemePreference />
      <LanguagePreference />
    </SettingsPage>
  );
}
