import SidebarNavItem from './SidebarNavItem'
import { useCreatePullupModal } from '../createPullup/CreatePullupModalContext'
import { MOCK_USER } from '../../lib/mockUser'
import './Sidebar.css'

import logo from '../../assets/icons/PullUp.svg'
import homeIcon from '../../assets/icons/home.svg'
import homeIconFilled from '../../assets/icons/home-filled.svg'
import friendsIcon from '../../assets/icons/friends.svg'
import friendsIconFilled from '../../assets/icons/friends-filled.svg'
import pullupsIcon from '../../assets/icons/pullups.svg'
import pullupsIconFilled from '../../assets/icons/pullups-filled.svg'
import mapIcon from '../../assets/icons/map.svg'
import mapIconFilled from '../../assets/icons/map-filled.svg'
import notificationIcon from '../../assets/icons/notification.svg'
import notificationIconFilled from '../../assets/icons/notification-filled.svg'
import profileIcon from '../../assets/icons/profile.svg'
import profileIconFilled from '../../assets/icons/profile-filled.svg'

import addIcon from '../../assets/icons/add.svg'
import avatarIcon from '../../assets/icons/avatar.svg'

function Sidebar() {
  const { openCreateModal } = useCreatePullupModal()

  return (
    <aside className="sidebar">
      <img className="logo" src={logo}/>

      <nav className="sidebarNav" aria-label="Main navigation">
        <SidebarNavItem
          to="/"
          label="Home"
          icon={homeIcon}
          activeIcon={homeIconFilled}
        />
        <SidebarNavItem
          to="/friends"
          label="Friends"
          icon={friendsIcon}
          activeIcon={friendsIconFilled}
        />
        <SidebarNavItem
          to="/pullups"
          label="Pullups"
          icon={pullupsIcon}
          activeIcon={pullupsIconFilled}
        />
        <SidebarNavItem
          to="/map"
          label="Map"
          icon={mapIcon}
          activeIcon={mapIconFilled}
        />
        <SidebarNavItem
          to="notifications"
          label="Notifications"
          icon={notificationIcon}
          activeIcon={notificationIconFilled}
          badge="6"
        />
        <SidebarNavItem
          to="profile"
          label="Profile"
          icon={profileIcon}
          activeIcon={profileIconFilled}
        />
      </nav>

      <div className="sidebarFooter">
        {/* <button
          type="button"
          className="sidebarCreateBtn"
          onClick={openCreateModal}
        >
          <img className="sidebarCreateBtnIcon" src={addIcon} alt="" />
          <span>Create Pullup</span>
        </button> */}

        <div className="sidebarUser">
          <img className="sidebarUserAvatar" src={avatarIcon} alt="" />
          <span className="sidebarUserName">{MOCK_USER.name}</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
