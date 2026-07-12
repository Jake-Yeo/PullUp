/** Defaults to localhost API; override with VITE_API_URL. Backend has CORS enabled. */
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'
