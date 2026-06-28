// import { useEffect, useRef, useState } from 'react'
// import './MapsPage.css'

// const UBC_BOOKSTORE = { lat: 49.2606, lng: -123.2460 }
// const DEFAULT_ZOOM = 15

// const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

// function MapsPage() {
//   const mapRef = useRef(null)
//   const mapInstanceRef = useRef(null)
//   const searchBoxRef = useRef(null)
//   const markerRef = useRef(null)
//   const watchIdRef = useRef(null)

//   const [locationStatus, setLocationStatus] = useState('pending')
//   const [searchQuery, setSearchQuery] = useState('')

//   useEffect(() => {
//     if (window.google?.maps) {
//       initMap()
//       return
//     }

//     if (document.getElementById('google-maps-script')) {
//       document.getElementById('google-maps-script').addEventListener('load', initMap)
//       return
//     }

//     const script = document.createElement('script')
//     script.id = 'google-maps-script'
//     script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places`
//     script.async = true
//     script.defer = true
//     script.onload = initMap
//     document.head.appendChild(script)

//     return () => {
//       if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current)
//       if (markerRef.current) markerRef.current.setMap(null)
//       document.querySelectorAll('.pac-container').forEach(el => el.remove()) // ← add this
//     }
//   }, [])

//   const initMap = () => {
//     if (!mapRef.current || mapInstanceRef.current) return

//     const map = new window.google.maps.Map(mapRef.current, {
//       center: UBC_BOOKSTORE,
//       zoom: DEFAULT_ZOOM,
//       mapTypeId: 'roadmap',
//       mapTypeControl: false,
//       streetViewControl: false,
//       fullscreenControl: false,
//       styles: [
//         { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
//       ],
//     })

//     mapInstanceRef.current = map

//     const autocomplete = new window.google.maps.places.Autocomplete(searchBoxRef.current, {
//       types: ['geocode', 'establishment'],
//     })

//     autocomplete.addListener('place_changed', () => {
//       const place = autocomplete.getPlace()
//       if (!place.geometry || !place.geometry.location) return

//       map.setCenter(place.geometry.location)
//       map.setZoom(DEFAULT_ZOOM)

//       if (markerRef.current) markerRef.current.setMap(null)
//       markerRef.current = new window.google.maps.Marker({
//         position: place.geometry.location,
//         map,
//         title: place.name,
//       })

//       setSearchQuery(place.name || '')
//     })

//     requestUserLocation(map)
//   }

//   const requestUserLocation = (map) => {
//     if (!navigator.geolocation) {
//       setLocationStatus('denied')
//       return
//     }

//     watchIdRef.current = navigator.geolocation.watchPosition(
//       (position) => {
//         const userCoords = {
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         }

//         map.setCenter(userCoords)
//         map.setZoom(DEFAULT_ZOOM)

//         if (markerRef.current) markerRef.current.setMap(null)
//         markerRef.current = new window.google.maps.Marker({
//           position: userCoords,
//           map,
//           title: 'Your location',
//           icon: {
//             path: window.google.maps.SymbolPath.CIRCLE,
//             scale: 8,
//             fillColor: '#3B6FE8',
//             fillOpacity: 1,
//             strokeColor: '#ffffff',
//             strokeWeight: 2,
//           },
//         })

//         setLocationStatus('granted')
//       },
//       () => {
//         setLocationStatus('denied')
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 10000,
//       }
//     )
//   }

//   const handleSearchKeyDown = (e) => {
//     if (e.key === 'Enter') e.preventDefault()
//   }

//   return (
//     <div className="mapsPage">
//       <div className="mapsSearchBar">
//         <span className="mapsSearchIcon">
//           <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
//             <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" />
//             <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//           </svg>
//         </span>
//         <input
//           ref={searchBoxRef}
//           type="text"
//           className="mapsSearchInput"
//           placeholder="Search for a location..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           onKeyDown={handleSearchKeyDown}
//         />
//         {searchQuery && (
//           <button
//             className="mapsSearchClear"
//             onClick={() => {
//               setSearchQuery('')
//               searchBoxRef.current.value = ''
//               searchBoxRef.current.focus()
//             }}
//           >
//             ✕
//           </button>
//         )}
//       </div>

//       {locationStatus === 'denied' && (
//         <div className="mapsLocationBanner">
//           📍 Showing UBC Bookstore — allow location access to center on you
//         </div>
//       )}

//       <div ref={mapRef} className="mapsContainer" />
//     </div>
//   )
// }

// export default MapsPage

export default function MapsPage() {
  return (
    <h1>Map</h1>
  );
}