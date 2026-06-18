import { useAuthStore } from '../store/auth'
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
        <div className="text-center">
          <div className="w-24 h-24 bg-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-4xl text-white">👤</span>
          </div>
          <h1 className="text-2xl font-bold mb-2">{user?.username}</h1>
          <p className="text-gray-600 mb-6">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded-lg transition"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </div>
  )
}