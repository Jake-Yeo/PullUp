import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import CreatePullupModal from '../create/CreatePullupModal'
import { CreatePullupModalProvider } from '../create/CreatePullupModalContext'
import './AppLayout.css'

function AppLayout() {
  return (
    <CreatePullupModalProvider>
      <div className="appLayout">
        <Sidebar />
        <main className="appLayoutMain">
          <div className='body'>
          <Outlet />
          </div>
      </main>
        <CreatePullupModal />
      </div>
    </CreatePullupModalProvider>
  )
}

export default AppLayout
