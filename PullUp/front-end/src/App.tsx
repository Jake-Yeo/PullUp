import { Routes, Route } from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import FriendsPage from './pages/FriendsPage'
import PullupsPage from './pages/PullupsPage'
import MapsPage from './pages/MapsPage'
import NotificationsPage from './pages/NotificationsPage'
import ProfilePage from './pages/ProfilePage'

import ManageFriendModal from './components/friend/ManageFriendModal'
import CreateCircleModal from './components/circle/CreateCircleModal'
import CreatePullupModal from './components/createPullup/CreatePullupModal'
import PullupDetailsModal from './components/pullupDetails/PullupDetailsModal'
import EditCircleModal from './components/circle/EditCircleModal'
import { PullupDetailsModalProvider } from './components/pullupDetails/PullupDetailsModalContext'

import AppDataLoader from './redux/AppDataLoader'

import './App.css'
import { ModalProvider } from './components/modal/ModalContext'
import AddFriendModal from './components/friend/AddFriendModal'
import RemoveFriendDialogModal from './components/friend/RemoveFriendDialogModal'

function App() {
  return (
    <AppDataLoader>
      <ModalProvider>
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

          <ManageFriendModal />
          <CreatePullupModal />
          <CreateCircleModal />
          <PullupDetailsModal />
          <EditCircleModal />
          <AddFriendModal />
          <RemoveFriendDialogModal />
        </PullupDetailsModalProvider>
      </ModalProvider>
    </AppDataLoader>
  )
}

export default App
