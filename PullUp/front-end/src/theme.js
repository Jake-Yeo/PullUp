import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#0072E2',
    },
    error: {
      main: '#b42318',
    },
    text: {
      primary: '#0F172A',
      secondary: '#6B7280',
    },
    background: {
      default: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: "'Inter', system-ui, 'Segoe UI', Roboto, sans-serif",
  },
  shape: {
    borderRadius: 8,
  },
})
