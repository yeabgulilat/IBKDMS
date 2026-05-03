import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { Sun, Moon, Menu, LogOut, Bell } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Navbar({ onMenuToggle, pageTitle }) {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700/60 flex items-center px-4 gap-4 sticky top-0 z-20 shrink-0">
      <button className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
        onClick={onMenuToggle}>
        <Menu size={20} />
      </button>

      <div className="flex-1">
        <h1 className="text-sm font-semibold text-gray-900 dark:text-white hidden sm:block">{pageTitle}</h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
        </button>

        {/* Dark mode toggle */}
        <button onClick={toggle}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
          title={dark ? 'Light mode' : 'Dark mode'}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User + logout */}
        <div className="flex items-center gap-2 pl-2 border-l border-gray-200 dark:border-gray-700">
          <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold text-sm">
            {user?.name?.charAt(0)}
          </div>
          <span className="text-sm text-gray-700 dark:text-gray-300 hidden sm:block max-w-[120px] truncate">{user?.name}</span>
          <button onClick={handleLogout}
            className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            title="Sign out">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}
