import { Routes, Route } from 'react-router-dom'
import { ModalProvider } from './components/modal/ModalContext'

import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import FriendsPage from './pages/FriendsPage'
import MapsPage from './pages/MapsPage'
import ProfilePage from './pages/ProfilePage'
import PullupsPage from './pages/PullupsPage'

import CreateCircleModal from './components/circle/CreateCircleModal'
import CreatePullupModal from './components/createPullup/CreatePullupModal'
import InviteModal from './components/pullupDetails/InviteModal'
import PullupDetailsModal from './components/pullupDetails/PullupDetailsModal'

import AppDataLoader from './redux/AppDataLoader'
import { useAuth0 } from '@auth0/auth0-react'
import { Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage'

import './App.css'
import OnboardingPage from './pages/OnboardingPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <div>Loading...</div>;

  return isAuthenticated ? children : <Navigate to="/auth" />;
}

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
        <Routes>
          <Route path='/auth' element={<AuthPage />} />
          <Route path='/onboarding' element={<OnboardingPage />} />
          <Route path='/' element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>} />
          <Route element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>}>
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
        <InviteModal />

      </ModalProvider>
    </AppDataLoader>
  )
}

export default App
