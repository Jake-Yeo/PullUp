import { Routes, Route } from 'react-router-dom'
import { ModalProvider } from './components/modal/ModalContext'

import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import FriendsPage from './pages/FriendsPage'
import MapsPage from './pages/MapsPage'
import ProfilePage from './pages/ProfilePage'
import PullupsPage from './pages/PullupsPage'

import ManageFriendModal from './components/friend/ManageFriendModal'
import AddFriendModal from './components/friend/AddFriendModal'
import RemoveFriendDialogModal from './components/friend/RemoveFriendDialogModal'
import CreateCircleModal from './components/circle/CreateCircleModal'
import CreatePullupModal from './components/createPullup/CreatePullupModal'
import EditPullupModal from './components/createPullup/EditPullupModal'
import EditCircleModal from './components/circle/EditCircleModal'
import DeleteCircleDialogModal from './components/circle/DeleteCircleDialogModal'
import InviteModal from './components/pullupDetails/InviteModal'
import PullupDetailsModal from './components/pullupDetails/PullupDetailsModal'

import AppDataLoader from './redux/AppDataLoader'

import './App.css'

function App() {
  return (
    <AppDataLoader>
      <ModalProvider>
          <Routes>
            <Route path='/' element={<DashboardPage />} />

            <Route element={<AppLayout />}>
              <Route path="friends" element={<FriendsPage />} />
              <Route path="pullups" element={<PullupsPage />} />
              <Route path="map" element={<MapsPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Routes>

          <ManageFriendModal />
          <AddFriendModal />
          <RemoveFriendDialogModal />
          <CreatePullupModal />
          <EditPullupModal />
          <CreateCircleModal />
          <EditCircleModal />
          <DeleteCircleDialogModal />
          <PullupDetailsModal />
          <InviteModal />
      </ModalProvider>
    </AppDataLoader>
  )
}

export default App
