import locationPinUrl from '../assets/icons/location-pin.svg'

export const MAP_MARKER_COLORS = {
  myPullup: '#0072E2',
  myPullupGlow: '#6687FF',
  otherPullup: '#E85D3B',
  otherPullupGlow: '#FF9B7A',
  search: '#6B7280',
  userLocation: '#3B6FE8',
} as const

export type MapMarkerType = 'myPullup' | 'otherPullup' | 'search'
export type PullupMarkerState = 'default' | 'selected'

export const MAP_MARKER_DISPLAY_SIZES = {
  default: 40,
  selected: 100,
} as const

type MarkerIconConfig = {
  url: string
  width: number
  height: number
  anchorX: number
  anchorY: number
}

const CALENDAR_ICON_PATHS = `<path d="M16.75 3.56V2C16.75 1.59 16.41 1.25 16 1.25C15.59 1.25 15.25 1.59 15.25 2V3.5H8.74999V2C8.74999 1.59 8.40999 1.25 7.99999 1.25C7.58999 1.25 7.24999 1.59 7.24999 2V3.56C4.54999 3.81 3.23999 5.42 3.03999 7.81C3.01999 8.1 3.25999 8.34 3.53999 8.34H20.46C20.75 8.34 20.99 8.09 20.96 7.81C20.76 5.42 19.45 3.81 16.75 3.56Z" fill="white"/>
<path d="M20 9.84H4C3.45 9.84 3 10.29 3 10.84V17C3 20 4.5 22 8 22H16C19.5 22 21 20 21 17V10.84C21 10.29 20.55 9.84 20 9.84Z" fill="white"/>`

const PULLUP_SVG = `<svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="17.5" cy="17.5" r="17" fill="white" stroke="#0072E2"/>
<circle cx="17.5" cy="17.5" r="13" fill="#0072E2"/>
<g transform="translate(17.5 17.5) scale(0.68) translate(-12 -11.5)">${CALENDAR_ICON_PATHS}</g>
</svg>`

const PULLUP_SELECTED_SVG = `<svg width="110" height="110" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_f_map_pullup_selected)">
<circle cx="55" cy="55" r="31" fill="#6687FF"/>
</g>
<circle cx="55" cy="55" r="17" fill="white" stroke="#0072E2"/>
<circle cx="55" cy="55" r="14" fill="#0072E2"/>
<g transform="translate(55 55) scale(0.68) translate(-12 -11.5)">${CALENDAR_ICON_PATHS}</g>
<defs>
<filter id="filter0_f_map_pullup_selected" x="0" y="0" width="110" height="110" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="12" result="effect1_foregroundBlur"/>
</filter>
</defs>
</svg>`

function toDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

function colorizePullupSvg(svg: string, accentColor: string, glowColor: string): string {
  return svg
    .replaceAll('#0072E2', accentColor)
    .replaceAll('#6687FF', glowColor)
}

function buildPullupIconConfig(
  svg: string,
  width: number,
  height: number,
): MarkerIconConfig {
  return {
    url: toDataUrl(svg),
    width,
    height,
    anchorX: width / 2,
    anchorY: height / 2,
  }
}

function getPullupConfigs(type: 'myPullup' | 'otherPullup') {
  const accent = type === 'myPullup' ? MAP_MARKER_COLORS.myPullup : MAP_MARKER_COLORS.otherPullup
  const glow = type === 'myPullup' ? MAP_MARKER_COLORS.myPullupGlow : MAP_MARKER_COLORS.otherPullupGlow

  return {
    default: buildPullupIconConfig(colorizePullupSvg(PULLUP_SVG, accent, glow), MAP_MARKER_DISPLAY_SIZES.default, MAP_MARKER_DISPLAY_SIZES.default),
    selected: buildPullupIconConfig(colorizePullupSvg(PULLUP_SELECTED_SVG, accent, glow), MAP_MARKER_DISPLAY_SIZES.selected, MAP_MARKER_DISPLAY_SIZES.selected),
  }
}

const PULLUP_MARKER_CONFIG = {
  myPullup: getPullupConfigs('myPullup'),
  otherPullup: getPullupConfigs('otherPullup'),
}

const SEARCH_MARKER_CONFIG: MarkerIconConfig = {
  url: locationPinUrl,
  width: 28,
  height: 28,
  anchorX: 14,
  anchorY: 28,
}

export function getPullupCreatorId(pullup: { creator?: { _id?: string } | string }): string {
  const creator = pullup.creator
  if (!creator) return ''
  return String(typeof creator === 'object' ? creator._id : creator)
}

export function getPullupMarkerType(
  pullup: { creator?: { _id?: string } | string },
  currentUserId: string,
): 'myPullup' | 'otherPullup' {
  return getPullupCreatorId(pullup) === String(currentUserId) ? 'myPullup' : 'otherPullup'
}

export function createMapMarkerIcon(
  maps: typeof google.maps,
  type: MapMarkerType,
  state: PullupMarkerState = 'default',
): google.maps.Icon {
  const config = type === 'search'
    ? SEARCH_MARKER_CONFIG
    : PULLUP_MARKER_CONFIG[type][state]

  return {
    url: config.url,
    scaledSize: new maps.Size(config.width, config.height),
    anchor: new maps.Point(config.anchorX, config.anchorY),
  }
}

export function getMarkerTipOffset(state: PullupMarkerState = 'default'): number {
  return state === 'selected'
    ? MAP_MARKER_DISPLAY_SIZES.selected / 2 + 4
    : MAP_MARKER_DISPLAY_SIZES.default / 2 + 4
}

export function getLegendMarkerIconUrl(type: MapMarkerType | 'userLocation'): string {
  if (type === 'userLocation') {
    return toDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14">
      <circle cx="7" cy="7" r="6" fill="${MAP_MARKER_COLORS.userLocation}" stroke="#ffffff" stroke-width="2"/>
    </svg>`)
  }

  if (type === 'search') {
    return SEARCH_MARKER_CONFIG.url
  }

  return PULLUP_MARKER_CONFIG[type].default.url
}
