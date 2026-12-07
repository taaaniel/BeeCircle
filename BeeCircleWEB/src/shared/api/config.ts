/** API base URL without a trailing slash, e.g. `/api` or `https://api.beecircleapp.com/api`. */
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
