import SidebarNavItem from './SidebarNavItem'
import { useCreatePullupModal } from '../createPullup/CreatePullupModalContext'
import { MOCK_USER } from '../../lib/mockUser'
import './Sidebar.css'

import homeIcon from '../../assets/icons/home.svg'
import homeFilledIcon from '../../assets/icons/home-filled.svg'
import friendsIcon from '../../assets/icons/friends.svg'
import friendsFilledIcon from '../../assets/icons/friends-filled.svg'
import eventsIcon from '../../assets/icons/events.svg'
import mapIcon from '../../assets/icons/map.svg'
import notificationIcon from '../../assets/icons/notification.svg'
import profileIcon from '../../assets/icons/profile.svg'
import addIcon from '../../assets/icons/add.svg'
import avatarIcon from '../../assets/icons/avatar.svg'

function Sidebar() {
  const { openCreateModal } = useCreatePullupModal()

  return (
    <aside className="sidebar">
      <div className="sidebarBrand">PullUp</div>

      <nav className="sidebarNav" aria-label="Main navigation">
        <SidebarNavItem
          to="/"
          label="Home"
          icon={homeIcon}
          activeIcon={homeFilledIcon}
        />
        <SidebarNavItem
          to="/friends"
          label="Friends"
          icon={friendsIcon}
          activeIcon={friendsFilledIcon}
        />
        <SidebarNavItem
          to="/pullups"
          label="Pullups"
          icon={eventsIcon}
        />
        <SidebarNavItem
          to="/map"
          label="Map"
          icon={mapIcon}
        />
        <SidebarNavItem
          label="Notifications"
          icon={notificationIcon}
          badge="6"
          disabled
        />
        <SidebarNavItem
          label="Profile"
          icon={profileIcon}
          disabled
        />
      </nav>

      <div className="sidebarFooter">
        <button
          type="button"
          className="sidebarCreateBtn"
          onClick={openCreateModal}
        >
          <img className="sidebarCreateBtnIcon" src={addIcon} alt="" />
          <span>Create Pullup</span>
        </button>

        <div className="sidebarUser">
          <img className="sidebarUserAvatar" src={avatarIcon} alt="" />
          <span className="sidebarUserName">{MOCK_USER.name}</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
