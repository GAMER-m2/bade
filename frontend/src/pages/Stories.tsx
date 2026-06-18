import { useState, useEffect } from 'react'

export default function Stories() {
  const [stories, setStories] = useState<any[]>([])

  useEffect(() => {
    // TODO: Charger les stories depuis l'API
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <h1 className="text-3xl font-bold text-white mb-8">Stories</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {stories.length === 0 ? (
          <p className="text-gray-400 col-span-full text-center py-16">
            Aucune story pour le moment
          </p>
        ) : (
          stories.map((story) => (
            <div key={story.id} className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition">
              <img src={story.image} alt="story" className="w-full h-64 object-cover" />
              <div className="p-3">
                <p className="text-white font-semibold truncate">{story.username}</p>
                <p className="text-gray-400 text-sm">Il y a {story.time}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}