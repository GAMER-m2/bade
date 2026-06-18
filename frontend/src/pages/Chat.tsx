import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/auth'

export default function Chat() {
  const [messages, setMessages] = useState<any[]>([])
  const [newMessage, setNewMessage] = useState('')
  const { user } = useAuthStore()

  useEffect(() => {
    // TODO: Connecter Socket.io pour les messages en temps réel
  }, [])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return
    setNewMessage('')
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-80 bg-white shadow-lg overflow-y-auto">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold text-yellow-500">SnapApp</h2>
        </div>
        <div className="p-4 space-y-2">
          {messages.length === 0 && (
            <p className="text-gray-500 text-center py-8">Aucune conversation</p>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-4"></div>
        <div className="p-4 bg-white border-t">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Écrivez un message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
            <button
              onClick={handleSendMessage}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition"
            >
              Envoyer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}