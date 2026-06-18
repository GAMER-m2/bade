import { useState, useEffect } from 'react'
import { Globe, Plus, Trash2, Clock } from 'lucide-react'

interface TimeZone {
  id: string
  name: string
  timezone: string
  offset: number
}

export default function WorldClock() {
  const [timeZones, setTimeZones] = useState<TimeZone[]>([
    { id: '1', name: 'New York', timezone: 'America/New_York', offset: -5 },
    { id: '2', name: 'Londres', timezone: 'Europe/London', offset: 0 },
    { id: '3', name: 'Paris', timezone: 'Europe/Paris', offset: 1 },
    { id: '4', name: 'Tokyo', timezone: 'Asia/Tokyo', offset: 9 },
  ])
  const [currentTime, setCurrentTime] = useState<Map<string, string>>(new Map())
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTimeZone, setNewTimeZone] = useState({ name: '', timezone: '' })

  const timezoneList = [
    { name: 'New York', timezone: 'America/New_York' },
    { name: 'Los Angeles', timezone: 'America/Los_Angeles' },
    { name: 'Londres', timezone: 'Europe/London' },
    { name: 'Paris', timezone: 'Europe/Paris' },
    { name: 'Tokyo', timezone: 'Asia/Tokyo' },
    { name: 'Sydney', timezone: 'Australia/Sydney' },
    { name: 'Dubai', timezone: 'Asia/Dubai' },
    { name: 'Hong Kong', timezone: 'Asia/Hong_Kong' },
    { name: 'Singapore', timezone: 'Asia/Singapore' },
    { name: 'Bangkok', timezone: 'Asia/Bangkok' },
    { name: 'Mumbai', timezone: 'Asia/Kolkata' },
    { name: 'São Paulo', timezone: 'America/Sao_Paulo' },
    { name: 'Buenos Aires', timezone: 'America/Argentina/Buenos_Aires' },
    { name: 'Istanbul', timezone: 'Europe/Istanbul' },
    { name: 'Moscou', timezone: 'Europe/Moscow' },
  ]

  useEffect(() => {
    const updateTime = () => {
      const times = new Map<string, string>()
      timeZones.forEach((tz) => {
        const formatter = new Intl.DateTimeFormat('fr-FR', {
          timeZone: tz.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
        times.set(tz.id, formatter.format(new Date()))
      })
      setCurrentTime(times)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [timeZones])

  const handleAddTimeZone = () => {
    if (!newTimeZone.name || !newTimeZone.timezone) return
    const newTz: TimeZone = {
      id: Date.now().toString(),
      name: newTimeZone.name,
      timezone: newTimeZone.timezone,
      offset: 0,
    }
    setTimeZones([...timeZones, newTz])
    setNewTimeZone({ name: '', timezone: '' })
    setShowAddForm(false)
  }

  const handleRemoveTimeZone = (id: string) => {
    setTimeZones(timeZones.filter((tz) => tz.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Horloge Mondiale</h1>
              <p className="text-slate-400 mt-1">Suivez l'heure dans les plus grands villes du monde</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            Ajouter un fuseau
          </button>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">Ajouter un nouveau fuseau horaire</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Ville</label>
                <input
                  type="text"
                  value={newTimeZone.name}
                  onChange={(e) => setNewTimeZone({ ...newTimeZone, name: e.target.value })}
                  placeholder="Ex: Sydney"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Fuseau horaire</label>
                <select
                  value={newTimeZone.timezone}
                  onChange={(e) => setNewTimeZone({ ...newTimeZone, timezone: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner un fuseau</option>
                  {timezoneList.map((tz) => (
                    <option key={tz.timezone} value={tz.timezone}>
                      {tz.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleAddTimeZone}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition"
              >
                Ajouter
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-semibold transition"
              >
                Annuler
              </button>
            </div>
          </div>
        )}

        {/* Clock Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {timeZones.map((tz) => (
            <div
              key={tz.id}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{tz.name}</h3>
                  <p className="text-sm text-slate-400">{tz.timezone}</p>
                </div>
                <button
                  onClick={() => handleRemoveTimeZone(tz.id)}
                  className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg opacity-0 group-hover:opacity-100 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Digital Clock */}
              <div className="mb-4">
                <div className="bg-gradient-to-r from-blue-900 to-cyan-900 rounded-lg p-6 mb-3 border border-blue-700 shadow-lg">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 font-mono tracking-wider">
                    {currentTime.get(tz.id) || '00:00:00'}
                  </div>
                </div>

                {/* Analog Clock */}
                <div className="flex justify-center">
                  <AnalogClock timezone={tz.timezone} />
                </div>
              </div>

              {/* Time Info */}
              <div className="bg-slate-700/50 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-400">
                  {new Date().toLocaleDateString('fr-FR', {
                    weekday: 'long',
                    timeZone: tz.timezone,
                  })}
                </p>
                <p className="text-sm text-slate-300 font-semibold">
                  {new Date().toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    timeZone: tz.timezone,
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AnalogClock({ timezone }: { timezone: string }) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const getTime = () => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    const [hours, minutes, seconds] = formatter.format(time).split(':').map(Number)
    return { hours: hours % 12, minutes, seconds }
  }

  const { hours, minutes, seconds } = getTime()
  const secondDegrees = (seconds / 60) * 360
  const minuteDegrees = (minutes / 60) * 360 + (seconds / 60) * 6
  const hourDegrees = (hours / 12) * 360 + (minutes / 60) * 30

  return (
    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border-4 border-slate-600 shadow-lg flex items-center justify-center">
      {/* Center dot */}
      <div className="absolute w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full z-10"></div>

      {/* Hour hand */}
      <div
        className="absolute w-2 h-8 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full origin-bottom left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2"
        style={{ transform: `translate(-50%, -50%) rotate(${hourDegrees}deg)` }}
      />

      {/* Minute hand */}
      <div
        className="absolute w-1.5 h-10 bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full origin-bottom left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2"
        style={{ transform: `translate(-50%, -50%) rotate(${minuteDegrees}deg)` }}
      />

      {/* Second hand */}
      <div
        className="absolute w-0.5 h-11 bg-red-500 origin-bottom left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2"
        style={{ transform: `translate(-50%, -50%) rotate(${secondDegrees}deg)` }}
      />

      {/* Hour markers */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30) * (Math.PI / 180)
        const x = Math.sin(angle) * 8
        const y = -Math.cos(angle) * 8
        return (
          <div
            key={i}
            className="absolute w-1 h-1 bg-slate-400 rounded-full"
            style={{
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
              left: '50%',
              top: '50%',
            }}
          />
        )
      })}
    </div>
  )
}