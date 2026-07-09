/**
 * Map page: plots upcoming pullups with locations, date filters, place search,
 * and opt-in geolocation to center on the user (falls back to UBC Bookstore).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import dayjs from 'dayjs'
import PlaceAutocompleteWidget from '../components/location/PlaceAutocompleteWidget'
import { useGoogleMaps } from '../hooks/useGoogleMaps'
import { formatLocationLabel, hasCoordinates, type PullupLocation } from '../lib/locationTypes'
import { filterPullupsByDate, filterPullupsWithLocation, MAP_DATE_FILTERS, type MapDateFilterKey } from '../lib/filterPullupsByDate'
import { MOCK_USER } from '../lib/mockUser'
import { getUserRsvps } from '../redux/rsvp/rsvpActions'
import { useModal } from '../components/modal/ModalContext'
import './MapsPage.css'

const UBC_BOOKSTORE = { lat: 49.2606, lng: -123.2460 }
const DEFAULT_ZOOM = 15

function MapsPage() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<google.maps.Map | null>(null)
  const userMarkerRef = useRef<google.maps.Marker | null>(null)
  const pullupMarkersRef = useRef(new Map<string, google.maps.Marker>())
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null)
  const watchIdRef = useRef<number | null>(null)

  const { isLoaded, loadError } = useGoogleMaps()
  const { openModal } = useModal()

  const upcomingRaw = useSelector((state: any) => state.rsvp.listsByType.upcoming)

  const [locationStatus, setLocationStatus] = useState('pending')
  const [dateFilter, setDateFilter] = useState<MapDateFilterKey>('thisWeek')

  useEffect(() => {
    getUserRsvps(MOCK_USER.id, 'upcoming').catch((err) => {
      console.error('Failed to load pullups for map:', err)
    })
  }, [])

  const pullupsWithLocation = useMemo(() => {
    const withCoords = filterPullupsWithLocation(upcomingRaw)
    return filterPullupsByDate(withCoords, dateFilter)
  }, [upcomingRaw, dateFilter])

  const requestUserLocation = useCallback((map: google.maps.Map) => {
    if (!navigator.geolocation) {
      setLocationStatus('denied')
      return
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const userCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }

        map.setCenter(userCoords)
        map.setZoom(DEFAULT_ZOOM)

        if (userMarkerRef.current) userMarkerRef.current.setMap(null)
        userMarkerRef.current = new window.google.maps.Marker({
          position: userCoords,
          map,
          title: 'Your location',
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#3B6FE8',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2,
          },
        })

        setLocationStatus('granted')
      },
      () => {
        setLocationStatus('denied')
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    )
  }, [])

  const initMap = useCallback(() => {
    if (!mapRef.current || mapInstanceRef.current || !window.google?.maps) return

    const map = new window.google.maps.Map(mapRef.current, {
      center: UBC_BOOKSTORE,
      zoom: DEFAULT_ZOOM,
      mapTypeId: 'roadmap',
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      styles: [
        { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
      ],
    })

    mapInstanceRef.current = map
    infoWindowRef.current = new window.google.maps.InfoWindow()
    requestUserLocation(map)
  }, [requestUserLocation])

  useEffect(() => {
    if (isLoaded) {
      initMap()
    }
  }, [isLoaded, initMap])

  useEffect(() => {
    return () => {
      if (watchIdRef.current != null) navigator.geolocation.clearWatch(watchIdRef.current)
      if (userMarkerRef.current) userMarkerRef.current.setMap(null)
      pullupMarkersRef.current.forEach((marker) => marker.setMap(null))
      pullupMarkersRef.current.clear()
    }
  }, [])

  const handlePlaceSelect = useCallback((location: PullupLocation) => {
    const map = mapInstanceRef.current
    if (!map || !hasCoordinates(location)) return

    const position = { lat: location.lat, lng: location.lng }
    map.setCenter(position)
    map.setZoom(DEFAULT_ZOOM)

    if (userMarkerRef.current) userMarkerRef.current.setMap(null)
    userMarkerRef.current = new window.google.maps.Marker({
      position,
      map,
      title: location.name || location.address,
    })
  }, [])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || !isLoaded) return

    pullupMarkersRef.current.forEach((marker) => marker.setMap(null))
    pullupMarkersRef.current.clear()

    if (pullupsWithLocation.length === 0) return

    const bounds = new window.google.maps.LatLngBounds()

    pullupsWithLocation.forEach((pullup: any) => {
      const position = {
        lat: pullup.location.lat,
        lng: pullup.location.lng,
      }

      const marker = new window.google.maps.Marker({
        position,
        map,
        title: pullup.title,
      })

      marker.addListener('click', () => {
        const date = dayjs(pullup.pullupDate)
        const formattedDate = date.isValid() ? date.format('MMM D, YYYY h:mm A') : ''
        const address = formatLocationLabel(pullup.location)

        const content = document.createElement('div')
        content.className = 'mapsInfoWindow'
        content.innerHTML = `
          <strong>${pullup.title}</strong>
          <p>${formattedDate}</p>
          <p>${address}</p>
        `

        const button = document.createElement('button')
        button.type = 'button'
        button.className = 'mapsInfoWindowButton'
        button.textContent = 'View details'
        button.addEventListener('click', () => {
          openModal('pullupDetails', { pullupId: pullup._id })
          infoWindowRef.current?.close()
        })
        content.appendChild(button)

        infoWindowRef.current?.setContent(content)
        infoWindowRef.current?.open({ map, anchor: marker })
      })

      pullupMarkersRef.current.set(String(pullup._id), marker)
      bounds.extend(position)
    })

    if (pullupsWithLocation.length > 1) {
      map.fitBounds(bounds, { padding: 60 })
    } else if (pullupsWithLocation.length === 1) {
      map.setCenter({
        lat: pullupsWithLocation[0].location.lat,
        lng: pullupsWithLocation[0].location.lng,
      })
      map.setZoom(DEFAULT_ZOOM)
    }
  }, [pullupsWithLocation, isLoaded, openModal])

  return (
    <div className="mapsPage">
      <div className="mapsControls">
        <div className="mapsSearchBar">
          {isLoaded && !loadError ? (
            <PlaceAutocompleteWidget
              placeholder="Search for a location..."
              onPlaceSelect={handlePlaceSelect}
            />
          ) : (
            <p className="mapsSearchUnavailable">
              {loadError ?? 'Loading maps…'}
            </p>
          )}
        </div>

        <div className="mapsFilterBar">
          {Object.entries(MAP_DATE_FILTERS).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`mapsFilterButton${dateFilter === key ? ' mapsFilterButtonActive' : ''}`}
              onClick={() => setDateFilter(key as MapDateFilterKey)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loadError && (
        <div className="mapsLocationBanner mapsErrorBanner">
          {loadError}
        </div>
      )}

      {locationStatus === 'denied' && !loadError && (
        <div className="mapsLocationBanner">
          Showing UBC Bookstore — allow location access to center on you
        </div>
      )}

      <div ref={mapRef} className="mapsContainer" />
    </div>
  )
}

export default MapsPage
