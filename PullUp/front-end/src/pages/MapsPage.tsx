/**
 * Map page: plots upcoming pullups with locations, date filters, place search,
 * and a My Location button to center on the user (falls back to UBC Bookstore).
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import dayjs from 'dayjs'
import PlaceAutocompleteWidget from '../components/location/PlaceAutocompleteWidget'
import { useGoogleMaps } from '../hooks/useGoogleMaps'
import { formatLocationLabel, hasCoordinates, type PullupLocation } from '../lib/locationTypes'
import { filterPullupsByDate, filterPullupsWithLocation, MAP_DATE_FILTERS, type MapDateFilterKey } from '../lib/filterPullupsByDate'
import {
  createMapMarkerIcon,
  getPullupMarkerType,
  getLegendMarkerIconUrl,
  getMarkerTipOffset,
} from '../lib/mapMarkerIcons'
import { getUserRsvps } from '../redux/rsvp/rsvpActions'
import { useModal } from '../components/modal/ModalContext'
import './MapsPage.css'

const UBC_BOOKSTORE = { lat: 49.2606, lng: -123.2460 }
const DEFAULT_ZOOM = 15
const MAP_FIT_PADDING = { top: 90, right: 120, bottom: 140, left: 120 }

function fitMapToPullups(
  map: google.maps.Map,
  pullups: Array<{ location: { lat: number; lng: number } }>,
) {
  if (pullups.length === 0) {
    map.setCenter(UBC_BOOKSTORE)
    map.setZoom(DEFAULT_ZOOM)
    return
  }

  const bounds = new window.google.maps.LatLngBounds()
  pullups.forEach((pullup) => {
    bounds.extend({
      lat: pullup.location.lat,
      lng: pullup.location.lng,
    })
  })

  if (pullups.length === 1) {
    map.setCenter(bounds.getCenter())
    map.setZoom(DEFAULT_ZOOM)
    return
  }

  map.fitBounds(bounds, MAP_FIT_PADDING)
}

function buildPullupPopupContent(
  pullup: { _id: string; title: string; pullupDate: string; location: PullupLocation },
  formattedDate: string,
  address: string,
  onViewDetails: () => void,
  onClose: () => void,
): HTMLDivElement {
  const popup = document.createElement('div')
  popup.className = 'mapsPullupPopup'

  const closeButton = document.createElement('button')
  closeButton.type = 'button'
  closeButton.className = 'mapsPullupPopupClose'
  closeButton.setAttribute('aria-label', 'Close')
  closeButton.textContent = '×'
  closeButton.addEventListener('click', (event) => {
    event.stopPropagation()
    onClose()
  })
  popup.appendChild(closeButton)

  const body = document.createElement('div')
  body.className = 'mapsPullupPopupBody'

  const title = document.createElement('div')
  title.className = 'mapsPullupPopupTitle'
  title.textContent = pullup.title
  body.appendChild(title)

  if (formattedDate) {
    const dateEl = document.createElement('div')
    dateEl.className = 'mapsPullupPopupMeta'
    dateEl.textContent = formattedDate
    body.appendChild(dateEl)
  }

  if (address) {
    const locationEl = document.createElement('div')
    locationEl.className = 'mapsPullupPopupMeta'
    locationEl.textContent = address
    body.appendChild(locationEl)
  }

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'mapsPullupPopupButton'
  button.textContent = 'View details'
  button.addEventListener('click', (event) => {
    event.stopPropagation()
    onViewDetails()
  })
  body.appendChild(button)

  popup.appendChild(body)
  return popup
}

function createPullupPopupOverlay(
  position: google.maps.LatLngLiteral,
  content: HTMLElement,
  markerTipOffset: number,
): google.maps.OverlayView {
  const overlay = new window.google.maps.OverlayView()
  let container: HTMLDivElement | null = null

  overlay.onAdd = function onAdd() {
    container = document.createElement('div')
    container.className = 'mapsPullupPopupAnchor'
    container.appendChild(content)
    this.getPanes()?.floatPane.appendChild(container)
  }

  overlay.draw = function draw() {
    if (!container) return
    const projection = this.getProjection()
    if (!projection) return

    const point = projection.fromLatLngToDivPixel(
      new window.google.maps.LatLng(position.lat, position.lng),
    )
    if (!point) return

    container.style.left = `${point.x}px`
    container.style.top = `${point.y - markerTipOffset}px`
  }

  overlay.onRemove = function onRemove() {
    container?.remove()
    container = null
  }

  return overlay
}

function MapsPage() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<google.maps.Map | null>(null)
  const userMarkerRef = useRef<google.maps.Marker | null>(null)
  const searchMarkerRef = useRef<google.maps.Marker | null>(null)
  const pullupMarkersRef = useRef(new Map<string, google.maps.Marker>())
  const pullupsByIdRef = useRef(new Map<string, any>())
  const selectedPullupIdRef = useRef<string | null>(null)
  const popupOverlayRef = useRef<google.maps.OverlayView | null>(null)
  const hasAutoFittedRef = useRef(false)

  const { isLoaded, loadError } = useGoogleMaps()
  const { openModal } = useModal()

  const upcomingRaw = useSelector((state: any) => state.rsvp.listsByType.upcoming)
  const userId = useSelector((state: any) => state.user.currentUser?._id)

  const [locationStatus, setLocationStatus] = useState<'idle' | 'locating' | 'granted' | 'denied'>('idle')
  const [dateFilter, setDateFilter] = useState<MapDateFilterKey>('all')

  useEffect(() => {
    if (!userId) return
    getUserRsvps(userId, 'upcoming').catch((err) => {
      console.error('Failed to load pullups for map:', err)
    })
  }, [userId])

  const pullupsWithLocation = useMemo(() => {
    const withCoords = filterPullupsWithLocation(upcomingRaw)
    return filterPullupsByDate(withCoords, dateFilter)
  }, [upcomingRaw, dateFilter])

  useEffect(() => {
    pullupsByIdRef.current = new Map(
      pullupsWithLocation.map((pullup: any) => [String(pullup._id), pullup]),
    )
  }, [pullupsWithLocation])

  const updateMarkerIcons = useCallback((selectedPullupId: string | null) => {
    selectedPullupIdRef.current = selectedPullupId

    pullupMarkersRef.current.forEach((marker, pullupId) => {
      const pullup = pullupsByIdRef.current.get(pullupId)
      if (!pullup) return

      const markerType = getPullupMarkerType(pullup, userId ?? '')
      const isSelected = pullupId === selectedPullupId

      marker.setIcon(createMapMarkerIcon(
        window.google.maps,
        markerType,
        isSelected ? 'selected' : 'default',
      ))
      marker.setZIndex(isSelected ? 10 : markerType === 'myPullup' ? 3 : 2)
    })
  }, [userId])

  const closePullupPopup = useCallback(() => {
    popupOverlayRef.current?.setMap(null)
    popupOverlayRef.current = null
    updateMarkerIcons(null)
  }, [updateMarkerIcons])

  const openPullupPopup = useCallback((
    map: google.maps.Map,
    position: google.maps.LatLngLiteral,
    pullup: { _id: string; title: string; pullupDate: string; location: PullupLocation },
  ) => {
    closePullupPopup()

    const date = dayjs(pullup.pullupDate)
    const formattedDate = date.isValid() ? date.format('MMM D, YYYY h:mm A') : ''
    const address = formatLocationLabel(pullup.location)

    const content = buildPullupPopupContent(
      pullup,
      formattedDate,
      address,
      () => {
        openModal('pullupDetails', { pullupId: pullup._id })
        closePullupPopup()
      },
      closePullupPopup,
    )

    const overlay = createPullupPopupOverlay(
      position,
      content,
      getMarkerTipOffset('selected'),
    )
    overlay.setMap(map)
    popupOverlayRef.current = overlay
    updateMarkerIcons(String(pullup._id))
  }, [closePullupPopup, openModal, updateMarkerIcons])

  const placeUserMarker = useCallback((map: google.maps.Map, userCoords: google.maps.LatLngLiteral) => {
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
      zIndex: 5,
    })
  }, [])

  const centerOnMyLocation = useCallback(() => {
    const map = mapInstanceRef.current
    if (!map) return

    closePullupPopup()
    if (searchMarkerRef.current) searchMarkerRef.current.setMap(null)

    if (!navigator.geolocation) {
      setLocationStatus('denied')
      return
    }

    setLocationStatus('locating')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userCoords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }

        map.panTo(userCoords)
        map.setZoom(DEFAULT_ZOOM)
        placeUserMarker(map, userCoords)
        hasAutoFittedRef.current = true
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
  }, [closePullupPopup, placeUserMarker])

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
    map.addListener('click', closePullupPopup)
  }, [closePullupPopup])

  useEffect(() => {
    if (isLoaded) {
      initMap()
    }
  }, [isLoaded, initMap])

  useEffect(() => {
    return () => {
      if (userMarkerRef.current) userMarkerRef.current.setMap(null)
      if (searchMarkerRef.current) searchMarkerRef.current.setMap(null)
      pullupMarkersRef.current.forEach((marker) => marker.setMap(null))
      pullupMarkersRef.current.clear()
      closePullupPopup()
    }
  }, [closePullupPopup])

  const handlePlaceSelect = useCallback((location: PullupLocation) => {
    const map = mapInstanceRef.current
    if (!map || !hasCoordinates(location)) return

    const position = { lat: location.lat, lng: location.lng }
    map.setCenter(position)
    map.setZoom(DEFAULT_ZOOM)
    hasAutoFittedRef.current = true

    if (userMarkerRef.current) userMarkerRef.current.setMap(null)
    if (searchMarkerRef.current) searchMarkerRef.current.setMap(null)
    searchMarkerRef.current = new window.google.maps.Marker({
      position,
      map,
      title: location.name || location.address,
      icon: createMapMarkerIcon(window.google.maps, 'search'),
      zIndex: 1,
    })
  }, [])

  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map || !isLoaded) return

    pullupMarkersRef.current.forEach((marker) => marker.setMap(null))
    pullupMarkersRef.current.clear()
    closePullupPopup()

    pullupsWithLocation.forEach((pullup: any) => {
      const position = {
        lat: pullup.location.lat,
        lng: pullup.location.lng,
      }

      const markerType = getPullupMarkerType(pullup, userId ?? '')

      const marker = new window.google.maps.Marker({
        position,
        map,
        title: pullup.title,
        icon: createMapMarkerIcon(window.google.maps, markerType),
        zIndex: markerType === 'myPullup' ? 3 : 2,
      })

      marker.addListener('click', () => {
        openPullupPopup(map, position, pullup)
      })

      pullupMarkersRef.current.set(String(pullup._id), marker)
    })

    // One-time fit on first non-empty pin set; date filter / later updates only sync markers.
    if (!hasAutoFittedRef.current && pullupsWithLocation.length > 0) {
      fitMapToPullups(map, pullupsWithLocation as Array<{ location: { lat: number; lng: number } }>)
      hasAutoFittedRef.current = true
    }
  }, [pullupsWithLocation, isLoaded, openPullupPopup, closePullupPopup, userId])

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
          Location access denied — click My Location and allow access to center on you
        </div>
      )}

      <button
        type="button"
        className="mapsMyLocationButton"
        onClick={centerOnMyLocation}
        disabled={!isLoaded || Boolean(loadError) || locationStatus === 'locating'}
        aria-label="Center map on my location"
      >
        <svg
          className="mapsMyLocationIcon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 2V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 19V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M2 12H5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M19 12H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span>{locationStatus === 'locating' ? 'Locating…' : 'My Location'}</span>
      </button>

      <div ref={mapRef} className="mapsContainer" />

      <div className="mapsLegend" aria-label="Map legend">
        <div className="mapsLegendTitle">Legend</div>
        {([
          { type: 'myPullup' as const, label: 'My pullups' },
          { type: 'otherPullup' as const, label: "Others' pullups" },
          { type: 'search' as const, label: 'Searched location' },
          { type: 'userLocation' as const, label: 'Your location' },
        ]).map(({ type, label }) => (
          <div key={type} className="mapsLegendItem">
            <img
              className={`mapsLegendIcon mapsLegendIcon${type.charAt(0).toUpperCase()}${type.slice(1)}`}
              src={getLegendMarkerIconUrl(type)}
              alt=""
            />
            <span className="mapsLegendLabel">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MapsPage
