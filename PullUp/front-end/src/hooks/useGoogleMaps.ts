/**
 * Loads the Google Maps JavaScript API (async + importLibrary) and exposes
 * cached maps/places library imports plus a useGoogleMaps hook for components.
 */
import { useEffect, useState } from 'react'

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
const SCRIPT_ID = 'google-maps-script'

let bootstrapPromise: Promise<void> | null = null
let mapsLibraryPromise: Promise<google.maps.MapsLibrary> | null = null
let placesLibraryPromise: Promise<google.maps.PlacesLibrary> | null = null

function isImportLibraryReady(): boolean {
  return typeof window.google?.maps?.importLibrary === 'function'
}

function waitForImportLibrary(): Promise<void> {
  if (isImportLibraryReady()) {
    return Promise.resolve()
  }

  return new Promise((resolve, reject) => {
    let attempts = 0
    const maxAttempts = 100
    const intervalMs = 50

    const check = () => {
      if (isImportLibraryReady()) {
        resolve()
        return
      }

      attempts += 1
      if (attempts >= maxAttempts) {
        reject(new Error('Google Maps failed to initialize'))
        return
      }

      setTimeout(check, intervalMs)
    }

    check()
  })
}

function ensureGoogleMapsScript(): Promise<void> {
  if (!GOOGLE_MAPS_API_KEY) {
    return Promise.reject(new Error('Google Maps API key is not configured'))
  }

  let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = SCRIPT_ID
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&loading=async`
    script.async = true
    script.defer = true
    script.onerror = () => {
      script?.setAttribute('data-error', 'true')
    }
    document.head.appendChild(script)
  }

  if (script.getAttribute('data-error') === 'true') {
    return Promise.reject(new Error('Failed to load Google Maps'))
  }

  return waitForImportLibrary()
}

function loadGoogleMapsBootstrap(): Promise<void> {
  if (isImportLibraryReady()) {
    return Promise.resolve()
  }

  if (bootstrapPromise) {
    return bootstrapPromise
  }

  bootstrapPromise = ensureGoogleMapsScript().catch((error) => {
    bootstrapPromise = null
    throw error
  })

  return bootstrapPromise
}

export async function importMapsLibrary(): Promise<google.maps.MapsLibrary> {
  if (!GOOGLE_MAPS_API_KEY) {
    throw new Error('Google Maps API key is not configured')
  }

  if (!mapsLibraryPromise) {
    mapsLibraryPromise = loadGoogleMapsBootstrap()
      .then(() => window.google.maps.importLibrary('maps'))
      .catch((error) => {
        mapsLibraryPromise = null
        throw error
      })
  }

  return mapsLibraryPromise
}

export async function importPlacesLibrary(): Promise<google.maps.PlacesLibrary> {
  if (!GOOGLE_MAPS_API_KEY) {
    throw new Error('Google Maps API key is not configured')
  }

  if (!placesLibraryPromise) {
    placesLibraryPromise = loadGoogleMapsBootstrap()
      .then(() => window.google.maps.importLibrary('places'))
      .catch((error) => {
        placesLibraryPromise = null
        throw error
      })
  }

  return placesLibraryPromise
}

export function useGoogleMaps() {
  const [isLoaded, setIsLoaded] = useState(isImportLibraryReady())
  const [loadError, setLoadError] = useState<string | null>(
    GOOGLE_MAPS_API_KEY ? null : 'Google Maps API key is not configured',
  )

  useEffect(() => {
    if (isLoaded) return undefined

    let cancelled = false

    importMapsLibrary()
      .then(() => {
        if (!cancelled) {
          setIsLoaded(true)
          setLoadError(null)
        }
      })
      .catch((error: Error) => {
        if (!cancelled) {
          setLoadError(error.message)
        }
      })

    return () => {
      cancelled = true
    }
  }, [isLoaded])

  return { isLoaded, loadError, apiKeyConfigured: Boolean(GOOGLE_MAPS_API_KEY) }
}
