import { isProduction } from './env';

const SEARCH_INDEXING_ENABLED = false;

export const isIndexable: boolean = isProduction && SEARCH_INDEXING_ENABLED;
