import { NavLink } from 'react-router-dom'
import { dashboardNav } from '../../config/nav'
import { useAuthStore } from '../../stores/useAuthStore'

const Header = () => {
  const { logout } = useAuthStore()

  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

      {/* LEFT */}
      <div className="flex items-center gap-6">
        <h1 className="font-bold text-lg">Admin</h1>

        <nav className="flex gap-4">
          {dashboardNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm ${
                  isActive
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-600 hover:text-blue-500'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* RIGHT */}
      <button
        onClick={logout}
        className="text-red-500 hover:text-red-600 transition"
      >
        Logout
      </button>
    </div>
  )
}

export default Header