/**
 * Location field for create/edit pullup forms.
 * Shows selected place label and embeds PlaceAutocompleteWidget for search.
 */
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useGoogleMaps } from '../../hooks/useGoogleMaps'
import { formatLocationLabel, type PullupLocation } from '../../lib/locationTypes'
import PlaceAutocompleteWidget from './PlaceAutocompleteWidget'

interface LocationPickerProps {
  value?: PullupLocation | null
  onChange?: (location: PullupLocation | null) => void
  disabled?: boolean
  placeholder?: string
  label?: string
  id?: string
}

function LocationPicker({
  value,
  onChange,
  disabled = false,
  placeholder = 'Add location',
  label = 'Location',
  id = 'pullup-location',
}: LocationPickerProps) {
  const { loadError, apiKeyConfigured } = useGoogleMaps()

  const handleClear = () => {
    onChange?.(null)
  }

  if (!apiKeyConfigured || loadError) {
    return (
      <Box id={id}>
        {label && (
          <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
            {label}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary">
          {loadError ?? 'Location search unavailable — pull-up can still be created without a location'}
        </Typography>
      </Box>
    )
  }

  return (
    <Box id={id}>
      {label && (
        <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5 }}>
          {label}
        </Typography>
      )}

      {value && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1,
            mb: 1,
            p: 1,
            borderRadius: 1,
            bgcolor: 'action.hover',
          }}
        >
          <Typography variant="body2">{formatLocationLabel(value)}</Typography>
          <Button
            size="small"
            onClick={handleClear}
            disabled={disabled}
            aria-label="Clear location"
          >
            Clear
          </Button>
        </Box>
      )}

      <PlaceAutocompleteWidget
        placeholder={placeholder}
        disabled={disabled}
        onPlaceSelect={(location) => onChange?.(location)}
      />
    </Box>
  )
}

export default LocationPicker
