import { defineConfig, globalIgnores } from 'eslint/config';

import node from '@bazaro/config/eslint/node';

export default defineConfig([globalIgnores(['src/generated/']), node]);
