import { Routes, Route, Link } from 'react-router-dom'
import { ModalProvider } from './components/modal/ModalContext'

import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import FriendsPage from './pages/FriendsPage'
import MapsPage from './pages/MapsPage'
import ProfilePage from './pages/ProfilePage'
import PullupsPage from './pages/PullupsPage'
import AlbumPage from './pages/AlbumPage'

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
import { useAuth0 } from '@auth0/auth0-react'
import { Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage'

import './App.css'
import OnboardingPage from './pages/OnboardingPage'
import DeletePhotoDialogModal from './components/album/DeletePhotoDialogModal'
import PhotoModal from './components/album/PhotoModal'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <div>Loading...</div>;

  return isAuthenticated ? children : <Navigate to="/auth" />;
}

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px' }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link 
        to="/" 
        style={{ 
          display: 'inline-block', 
          marginTop: '15px', 
          padding: '10px 20px', 
          backgroundColor: '#007bff', 
          color: '#fff', 
          textDecoration: 'none', 
          borderRadius: '5px' 
        }}
      >
        Go Back Home
      </Link>
    </div>
  )
}

function App() {
  return (
    <AppDataLoader>
      <ModalProvider>
        <Routes>
          {/* Public Routes */}
          <Route path='/auth' element={<AuthPage />} />
          <Route path='/onboarding' element={<OnboardingPage />} />

          {/* Protected Routes */}
          <Route
            path='/'
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="album/:id" element={<AlbumPage />} />
            <Route path="friends" element={<FriendsPage />} />
            <Route path="pullups" element={<PullupsPage />} />
            <Route path="map" element={<MapsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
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
          <DeletePhotoDialogModal/>
          <PhotoModal/>
      </ModalProvider>
    </AppDataLoader>
  )
}

export default App
