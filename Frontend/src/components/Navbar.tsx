import { Link, useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'

export default function Navbar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold flex items-center gap-2">
            🛡️ Women Safety
          </Link>

          <div className="hidden md:flex gap-6">
            {user ? (
              <>
                <Link to="/sos" className="hover:bg-red-700 px-3 py-2 rounded transition">
                  🚨 SOS
                </Link>
                <Link to="/location" className="hover:bg-red-700 px-3 py-2 rounded transition">
                  📍 Location
                </Link>
                <Link to="/rights" className="hover:bg-red-700 px-3 py-2 rounded transition">
                  📚 Rights
                </Link>
                <Link to="/community" className="hover:bg-red-700 px-3 py-2 rounded transition">
                  💬 Community
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="hover:bg-red-700 px-3 py-2 rounded transition">
                    📊 Admin
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-red-700 hover:bg-red-800 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:bg-red-700 px-3 py-2 rounded transition">
                  Login
                </Link>
                <Link to="/register" className="bg-white text-red-600 px-3 py-2 rounded hover:bg-gray-100 transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {user && (
            <div className="hidden md:block text-sm">
              Welcome, {user.name}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
