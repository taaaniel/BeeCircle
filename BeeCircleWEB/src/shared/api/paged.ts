/** Paged list envelope (docs/backend-learning/02-api-conventions.md); `page` is 1-based. */
export interface PagedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
}
