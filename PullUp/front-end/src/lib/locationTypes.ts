/**
 * Shared pullup location types and helpers for map, create/edit, and API layers.
 * Normalizes Google Places (New) results into PullupLocation objects stored on pullups.
 */
export interface PullupLocation {
  lat: number
  lng: number
  address?: string
  name?: string
  placeId?: string
}

export type LocationInput = PullupLocation | string | null | undefined

export function hasCoordinates(location: LocationInput): location is PullupLocation {
  return location != null
    && typeof location === 'object'
    && typeof location.lat === 'number'
    && typeof location.lng === 'number'
    && !Number.isNaN(location.lat)
    && !Number.isNaN(location.lng)
}

export function formatLocationLabel(location: LocationInput): string {
  if (!location) return 'No location'
  if (typeof location === 'string' && location.trim()) return location.trim()
  if (location.name?.trim()) return location.name.trim()
  if (location.address?.trim()) return location.address.trim()
  if (hasCoordinates(location)) {
    return `${location.lat}, ${location.lng}`
  }
  return 'No location'
}

export function buildGoogleMapsUrl(location: LocationInput): string | null {
  if (!hasCoordinates(location)) return null

  const params = new URLSearchParams({
    api: '1',
    query: `${location.lat},${location.lng}`,
  })

  if (location.placeId) {
    params.set('query_place_id', location.placeId)
  }

  return `https://www.google.com/maps/search/?${params.toString()}`
}

function readCoordinate(value: number | (() => number) | undefined): number | undefined {
  return typeof value === 'function' ? value() : value
}

export function locationFromNewPlace(place: google.maps.places.Place): PullupLocation | null {
  const loc = place?.location
  if (!loc) return null

  const lat = readCoordinate(loc.lat as number | (() => number))
  const lng = readCoordinate(loc.lng as number | (() => number))

  if (typeof lat !== 'number' || typeof lng !== 'number' || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null
  }

  const displayName = typeof place.displayName === 'string'
    ? place.displayName
    : place.displayName?.text ?? ''

  return {
    lat,
    lng,
    address: place.formattedAddress ?? '',
    name: displayName,
    placeId: place.id ?? '',
  }
}
