import { NavLink } from 'react-router-dom'
import { Home, MessageCircle, Calendar, User } from 'lucide-react'

/**
 * Bottom navigation bar for the mobile wireframe.
 * Uses React Router NavLink to highlight the current route.
 */
export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Primary navigation">
      <NavLink
        to="/home"
        className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
      >
        <Home size={18} />
        Home
      </NavLink>
      <NavLink
        to="/chats"
        className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
      >
        <MessageCircle size={18} />
        Chats
      </NavLink>
      <NavLink
        to="/schedule"
        className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
      >
        <Calendar size={18} />
        Schedule
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
      >
        <User size={18} />
        Profile
      </NavLink>
    </nav>
  )
}
