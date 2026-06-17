import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import './AppLayout.css'

function AppLayout() {
  return (
    <div className="appLayout">
      <Sidebar />
      <main className="appLayoutMain">
        <div className='body'>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AppLayout
