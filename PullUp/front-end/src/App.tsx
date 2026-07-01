import { Routes, Route } from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'
import AppModal from './components/modal/AppModal'
import DashboardPage from './pages/DashboardPage'
import FriendsPage from './pages/FriendsPage'
import PullupsPage from './pages/PullupsPage'
import MapsPage from './pages/MapsPage'
import NotificationsPage from './pages/NotificationsPage'
import ProfilePage from './pages/ProfilePage'
import CreateCircleModal from './components/circle/CreateCircleModal'

import CreatePullupModal from './components/createPullup/CreatePullupModal'
// import { CreatePullupModalProvider } from './components/createPullup/CreatePullupModalContext'
import PullupDetailsModal from './components/pullupDetails/PullupDetailsModal'
import { PullupDetailsModalProvider } from './components/pullupDetails/PullupDetailsModalContext'

import AppDataLoader from './redux/AppDataLoader'

import './App.css'
import { ModalProvider } from './components/modal/ModalContext'

function App() {
  return (
    <AppDataLoader>
      <ModalProvider>
      {/* <CreatePullupModalProvider> */}
        <PullupDetailsModalProvider>
          <Routes>
            <Route path='/' element={<DashboardPage />} />
            {/* <Route path='/test' element={<AppModal />} /> */}

            <Route element={<AppLayout />}>
              <Route path="friends" element={<FriendsPage />} />
              <Route path="pullups" element={<PullupsPage />} />
              <Route path="map" element={<MapsPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Routes>

          <CreatePullupModal />
          <CreateCircleModal />
          <PullupDetailsModal />
          
        </PullupDetailsModalProvider>
      {/* </CreatePullupModalProvider> */}
      </ModalProvider>
    </AppDataLoader>
  )
}

export default App
