import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import DashboardPage from './pages/DashboardPage'
import CreatePullupPage from './pages/CreatePullupPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path='/' element={<DashboardPage />} />
      <Route element={<AppLayout />}>
        <Route path="create" element={<CreatePullupPage />} />
      </Route>
    </Routes>
  )
}

export default App
