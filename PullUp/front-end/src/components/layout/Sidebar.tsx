// This is the componenet for the side navigation bar

import SidebarNavItem from './SidebarNavItem'
import './Sidebar.css'

import { Link } from 'react-router-dom'

import logo from '../../assets/icons/PullUp.svg'
import homeIcon from '../../assets/icons/home.svg'
import homeIconFilled from '../../assets/icons/home-filled.svg'
import friendsIcon from '../../assets/icons/friends.svg'
import friendsIconFilled from '../../assets/icons/friends-filled.svg'
import pullupsIcon from '../../assets/icons/pullups.svg'
import pullupsIconFilled from '../../assets/icons/pullups-filled.svg'
import mapIcon from '../../assets/icons/map.svg'
import mapIconFilled from '../../assets/icons/map-filled.svg'
import profileIcon from '../../assets/icons/profile.svg'
import profileIconFilled from '../../assets/icons/profile-filled.svg'

import { useSelector } from 'react-redux'

// Replace with user's profile picture
import avatarIcon from '../../assets/icons/avatar.svg'

function Sidebar() {
  const currentUserName = useSelector((state: any) => state.user.currentUser.name)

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
          to="profile"
          label="Profile"
          icon={profileIcon}
          activeIcon={profileIconFilled}
        />
      </nav>

      <div className="sidebarFooter">
        <Link to="profile" className="sidebarUser">
          <img className="sidebarUserAvatar" src={avatarIcon} alt="" />
          <span className="sidebarUserName">{currentUserName}</span>
        </Link>
      </div>
    </aside>
  )
}

export default Sidebar
