import { SEARCH_INDEXING_ENABLED } from '@bazaro/shared';

const isProduction = process.env.VERCEL_ENV === 'production';

export const isIndexable = isProduction && SEARCH_INDEXING_ENABLED;
