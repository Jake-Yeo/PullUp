import { NavLink } from 'react-router-dom'
import './SidebarNavItem.css'

function SidebarNavItem({
  to,
  label,
  icon,
  activeIcon,
  disabled = false,
  badge,
}) {
  const iconSrc = icon

  if (disabled) {
    return (
      <span className="sidebarNavItem sidebarNavItemDisabled" aria-disabled="true">
        <img className="sidebarNavItemIcon" src={iconSrc} alt="" />
        <span className="sidebarNavItemLabel">{label}</span>
        {badge != null && <span className="sidebarNavItemBadge">{badge}</span>}
      </span>
    )
  }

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
