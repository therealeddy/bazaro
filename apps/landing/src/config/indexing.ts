import { SEARCH_INDEXING_ENABLED } from '@bazaro/shared';

import { isProduction } from './env';

export const isIndexable = isProduction && SEARCH_INDEXING_ENABLED;
