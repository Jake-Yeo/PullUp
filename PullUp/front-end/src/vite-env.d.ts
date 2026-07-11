/** Ambient types for Vite env vars and the Google Maps JavaScript API. */
/// <reference types="vite/client" />
/// <reference types="google.maps" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_GOOGLE_MAPS_API_KEY?: string
  readonly VITE_USE_MOCK_API?: string
  readonly VITE_DEV_USER_ID?: string
  readonly VITE_DEV_USER_NAME?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
