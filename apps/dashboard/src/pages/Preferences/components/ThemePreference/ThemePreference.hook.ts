import { useState } from 'react';

import { getTheme, setTheme, type Theme } from '@bazaro/ui';

import { storageKeys } from '../../../../utils';

export function useThemePreference() {
  const [selectedTheme, setSelectedTheme] = useState(getTheme);

  function selectTheme(theme: Theme) {
    setTheme(theme, storageKeys.theme);
    setSelectedTheme(theme);
  }

  return { selectedTheme, selectTheme };
}
