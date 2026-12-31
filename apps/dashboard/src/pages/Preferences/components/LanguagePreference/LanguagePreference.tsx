import { useTranslations } from 'use-intl';

import { locales } from '@bazaro/shared/i18n';
import { flags } from '@bazaro/ui';

import { SettingsSection } from '../../../../templates';
import { PreferenceOption } from '../PreferenceOption';
import { useLanguagePreference } from './LanguagePreference.hook';

export function LanguagePreference() {
  const t = useTranslations('preferences');
  const localeSwitcher = useTranslations('localeSwitcher');
  const { locale, selectLocale } = useLanguagePreference();

  return (
    <SettingsSection title={t('language.title')} description={t('language.description')}>
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">{t('language.title')}</legend>
        {locales.map((option) => (
          <PreferenceOption
            key={option}
            name="language"
            label={localeSwitcher(`locales.${option}`)}
            icon={<img src={flags[option]} alt="" className="h-4 w-6 rounded-xs" />}
            isSelected={locale === option}
            onSelect={() => selectLocale(option)}
          />
        ))}
      </fieldset>
    </SettingsSection>
  );
}
