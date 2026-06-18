import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import CreatePullupModal from '../createPullup/CreatePullupModal'
import { CreatePullupModalProvider } from '../createPullup/CreatePullupModalContext'
import './AppLayout.css'

function AppLayout() {
  // CreatePullupModalProvider is feature-specific for now. When we add more
  // modals (e.g. create circle), consolidate into a shared ModalProvider.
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
