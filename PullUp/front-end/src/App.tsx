import { Routes, Route } from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import FriendsPage from './pages/FriendsPage'
import PullupsPage from './pages/PullupsPage'
import MapsPage from './pages/MapsPage'
import NotificationsPage from './pages/NotificationsPage'
import ProfilePage from './pages/ProfilePage'

import CreatePullupModal from './components/createPullup/CreatePullupModal'
import { CreatePullupModalProvider } from './components/createPullup/CreatePullupModalContext'
import PullupDetailsModal from './components/pullupDetails/PullupDetailsModal'
import { PullupDetailsModalProvider } from './components/pullupDetails/PullupDetailsModalContext'

import AppDataLoader from './redux/AppDataLoader'

import './App.css'

function App() {
  return (
    <AppDataLoader>
      <CreatePullupModalProvider>
        <PullupDetailsModalProvider>
          <Routes>
            <Route path='/' element={<DashboardPage />} />

            <Route element={<AppLayout />}>
              <Route path="friends" element={<FriendsPage />} />
              <Route path="pullups" element={<PullupsPage />} />
              <Route path="map" element={<MapsPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Routes>
          <CreatePullupModal />
          <PullupDetailsModal />
        </PullupDetailsModalProvider>
      </CreatePullupModalProvider>
    </AppDataLoader>
  )
}

export default App
