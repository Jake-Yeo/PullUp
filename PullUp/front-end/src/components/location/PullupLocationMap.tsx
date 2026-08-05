/**
 * Read-only embedded map for pullup detail view.
 * Renders a marker at the pullup location with an "Open in Google Maps" link.
 */
import { useEffect, useRef } from 'react'
import { useGoogleMaps } from '../../hooks/useGoogleMaps'
import { buildGoogleMapsUrl, formatLocationLabel, hasCoordinates, type PullupLocation } from '../../lib/locationTypes'
import './PullupLocationMap.css'

const DEFAULT_ZOOM = 15

interface PullupLocationMapProps {
  location: PullupLocation | null | undefined
}

function PullupLocationMap({ location }: PullupLocationMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<google.maps.Map | null>(null)
  const { isLoaded } = useGoogleMaps()

  useEffect(() => {
    if (!isLoaded || !mapRef.current || !hasCoordinates(location) || mapInstanceRef.current) {
      return undefined
    }

    const center = { lat: location.lat, lng: location.lng }
    const map = new window.google.maps.Map(mapRef.current, {
      center,
      zoom: DEFAULT_ZOOM,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      disableDefaultUI: true,
      zoomControl: true,
      clickableIcons: false,
    })

    new window.google.maps.Marker({
      position: center,
      map,
    })

    mapInstanceRef.current = map

    return () => {
      mapInstanceRef.current = null
    }
  }, [isLoaded, location])

  if (!hasCoordinates(location)) {
    return null
  }

  const mapsUrl = buildGoogleMapsUrl(location)
  const label = formatLocationLabel(location)

  return (
    <div className="pullupLocationMap">
      <div ref={mapRef} className="pullupLocationMapEmbed" />
      <p className="pullupLocationMapAddress">{label}</p>
      {mapsUrl && (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pullupLocationMapLink"
        >
          Open in Google Maps
        </a>
      )}
    </div>
  )
}

export default PullupLocationMap
