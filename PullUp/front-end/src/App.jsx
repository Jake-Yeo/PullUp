import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import CreatePullupPage from './pages/CreatePullupPage'
import FriendsPage from './pages/FriendsPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="create" element={<CreatePullupPage />} />
        <Route path="friends" element={<FriendsPage />} />
      </Route>
    </Routes>
  )
}

export default App
