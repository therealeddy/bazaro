const SEARCH_INDEXING_ENABLED = false;

const isProduction = process.env.VERCEL_ENV === 'production';

export const isIndexable: boolean = isProduction && SEARCH_INDEXING_ENABLED;
