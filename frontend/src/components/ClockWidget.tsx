import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'

interface ClockWidgetProps {
  timezone: string
  city: string
}

export default function ClockWidget({ timezone, city }: ClockWidgetProps) {
  const [time, setTime] = useState<string>('')
  const [date, setDate] = useState<string>('')

  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat('fr-FR', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })

      const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
        timeZone: timezone,
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })

      setTime(formatter.format(new Date()))
      setDate(dateFormatter.format(new Date()))
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [timezone])

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-4 border border-slate-700 hover:border-blue-500 transition">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-blue-400" />
        <h3 className="text-sm font-semibold text-white">{city}</h3>
      </div>
      <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 font-mono mb-2">
        {time}
      </div>
      <p className="text-xs text-slate-400 capitalize">{date}</p>
    </div>
  )
}