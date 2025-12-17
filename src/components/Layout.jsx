import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../hooks/useTheme'
import clsx from 'clsx'

export default function Layout() {
  const { user, role, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const isManager = role === 'Manager'
  const isStoreKeeper = role === 'StoreKeeper'

  return (
    <div className={clsx('app', theme)}>
      <header className="topbar">
        <div className="brand">Slooze CMS</div>
        <div className="actions">
          <button className="btn ghost" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
          {user ? (
            <>
              <span className="user">{user.email} · {role}</span>
              <button
                className="btn"
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink className="btn" to="/login">Login</NavLink>
          )}
        </div>
      </header>

      <div className="layout">
        <nav className="sidebar">
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  clsx('nav-link', isActive && 'active', !isManager && 'disabled')
                }
                onClick={(e) => {
                  if (!isManager) e.preventDefault()
                }}
              >
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  clsx('nav-link', isActive && 'active', !(isManager || isStoreKeeper) && 'disabled')
                }
                onClick={(e) => {
                  if (!(isManager || isStoreKeeper)) e.preventDefault()
                }}
              >
                Products
              </NavLink>
            </li>
          </ul>
        </nav>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
