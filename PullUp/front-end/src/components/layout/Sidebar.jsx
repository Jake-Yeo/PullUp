import { NavLink } from 'react-router-dom'
import SidebarNavItem from './SidebarNavItem'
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
          label="Pullups"
          icon={eventsIcon}
          disabled
        />
        <SidebarNavItem
          label="Map"
          icon={mapIcon}
          disabled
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
        <NavLink
          to="/create"
          className={({ isActive }) =>
            `sidebarCreateBtn${isActive ? ' sidebarCreateBtnActive' : ''}`
          }
        >
          <img className="sidebarCreateBtnIcon" src={addIcon} alt="" />
          <span>Create Pullup</span>
        </NavLink>

        <div className="sidebarUser">
          <img className="sidebarUserAvatar" src={avatarIcon} alt="" />
          <span className="sidebarUserName">455 Student</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
