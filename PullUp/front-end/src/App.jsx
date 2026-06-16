import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import CreatePullupPage from './pages/CreatePullupPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="create" element={<CreatePullupPage />} />
      </Route>
    </Routes>
  )
}

export default App
