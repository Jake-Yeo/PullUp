/**
 * Google Places API (New) autocomplete widget.
 * Mounts PlaceAutocompleteElement, fetches place fields on select, and emits PullupLocation.
 */
import { useEffect, useRef } from 'react'
import { importPlacesLibrary } from '../../hooks/useGoogleMaps'
import { locationFromNewPlace, type PullupLocation } from '../../lib/locationTypes'
import './PlaceAutocompleteWidget.css'

interface PlaceSelectEvent extends Event {
  placePrediction: google.maps.places.PlacePrediction
}

interface PlaceAutocompleteWidgetProps {
  onPlaceSelect?: (location: PullupLocation) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

function PlaceAutocompleteWidget({
  onPlaceSelect,
  placeholder = 'Search for a location...',
  disabled = false,
  className = '',
}: PlaceAutocompleteWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const elementRef = useRef<google.maps.places.PlaceAutocompleteElement | null>(null)
  const onPlaceSelectRef = useRef(onPlaceSelect)

  onPlaceSelectRef.current = onPlaceSelect

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let cancelled = false
    let selectHandler: ((event: PlaceSelectEvent) => Promise<void>) | null = null

    async function mountWidget() {
      try {
        await importPlacesLibrary()
        if (cancelled || !containerRef.current) return

        const placeAutocomplete = new window.google.maps.places.PlaceAutocompleteElement({
          placeholder,
        })

        selectHandler = async (event: PlaceSelectEvent) => {
          try {
            const place = event.placePrediction.toPlace()
            await place.fetchFields({
              fields: ['id', 'displayName', 'formattedAddress', 'location'],
            })
            const location = locationFromNewPlace(place)
            if (location) {
              onPlaceSelectRef.current?.(location)
            }
          } catch (error) {
            console.error('Failed to fetch place details:', error)
          }
        }

        placeAutocomplete.addEventListener('gmp-select', selectHandler as EventListener)
        container.appendChild(placeAutocomplete)
        elementRef.current = placeAutocomplete
      } catch (error) {
        console.error('Failed to load Place Autocomplete:', error)
      }
    }

    mountWidget()

    return () => {
      cancelled = true
      const element = elementRef.current
      if (element && selectHandler) {
        element.removeEventListener('gmp-select', selectHandler as EventListener)
        element.remove()
      }
      elementRef.current = null
    }
  }, [placeholder])

  useEffect(() => {
    const element = elementRef.current
    if (!element) return
    if (disabled) {
      element.setAttribute('disabled', 'true')
    } else {
      element.removeAttribute('disabled')
    }
  }, [disabled])

  return (
    <div
      ref={containerRef}
      className={`placeAutocompleteWidget${disabled ? ' placeAutocompleteWidget--disabled' : ''}${className ? ` ${className}` : ''}`}
    />
  )
}

export default PlaceAutocompleteWidget
