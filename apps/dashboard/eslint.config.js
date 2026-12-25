import { defineConfig } from 'eslint/config';

import react from '@bazaro/config/eslint/react';

export default defineConfig(react, {
  files: ['e2e/**'],
  rules: { 'react-hooks/rules-of-hooks': 'off' },
});
