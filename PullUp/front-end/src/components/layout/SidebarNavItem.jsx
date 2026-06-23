// This is the component for the sidebar items 

import { NavLink } from 'react-router-dom'
import './SidebarNavItem.css'

function SidebarNavItem({
  to,
  label,
  icon,
  activeIcon,
  badge,
}) {
  const iconSrc = icon

  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `sidebarNavItem${isActive ? ' sidebarNavItemActive' : ''}`
      }
    >
      {({ isActive }) => (
        <>
          <img
            className="sidebarNavItemIcon"
            src={isActive && activeIcon ? activeIcon : iconSrc}
            alt=""
          />
          <span className="sidebarNavItemLabel">{label}</span>
          {badge != null && (
            <span
              className={`sidebarNavItemBadge${isActive ? ' sidebarNavItemBadgeActive' : ''}`}
            >{badge}</span>)}
        </>
      )}
    </NavLink>
  )
}

export default SidebarNavItem
