import { type Control, useWatch } from 'react-hook-form';
import { useTranslations } from 'use-intl';

import { RequirementList } from '@bazaro/ui';

import { passwordRules } from '../../../../services/users/schemas';
import type { RegisterFields } from '../RegisterForm.schema';

type PasswordRequirementsProps = {
  id: string;
  control: Control<RegisterFields>;
  className?: string;
};

const ruleNames = Object.keys(passwordRules) as (keyof typeof passwordRules)[];

export function PasswordRequirements({ id, control, className }: PasswordRequirementsProps) {
  const t = useTranslations('register.passwordRequirements');
  const password = useWatch({ control, name: 'password' });

  const requirements = ruleNames.map((name) => ({
    label: t(`rules.${name}`),
    isMet: passwordRules[name].test(password),
  }));

  return (
    <RequirementList
      id={id}
      requirements={requirements}
      metLabel={t('met')}
      pendingLabel={t('pending')}
      className={className}
    />
  );
}
