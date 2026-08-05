import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import './index.css'
import App from './App.jsx'
import { ToastProvider } from './components/toast/ToastProvider.jsx'
import { store } from './redux/Store.js'
import { theme } from './theme.js'
import { AuthProvider } from './auth/AuthContext.tsx'

Object.keys(localStorage)
  .filter((key) => key.startsWith('@@auth0spajs@@'))
  .forEach((key) => localStorage.removeItem(key))

createRoot(document.getElementById('root') as HTMLElement).render( // Will trust that 'root' is always defined
  <StrictMode>
    <AuthProvider>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <CssBaseline />
            <BrowserRouter>
              <ToastProvider>
                <App />
              </ToastProvider>
            </BrowserRouter>
          </LocalizationProvider>
        </ThemeProvider>
      </Provider>
    </AuthProvider>
  </StrictMode>,
)
