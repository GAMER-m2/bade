import { useState, useEffect } from 'react'

interface ClockState {
  time: string
  date: string
  hours: number
  minutes: number
  seconds: number
}

export const useClock = (timezone: string): ClockState => {
  const [clock, setClock] = useState<ClockState>({
    time: '00:00:00',
    date: '',
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const updateClock = () => {
      const now = new Date()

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
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })

      const [hours, minutes, seconds] = formatter
        .format(now)
        .split(':')
        .map(Number)

      setClock({
        time: formatter.format(now),
        date: dateFormatter.format(now),
        hours,
        minutes,
        seconds,
      })
    }

    updateClock()
    const interval = setInterval(updateClock, 1000)
    return () => clearInterval(interval)
  }, [timezone])

  return clock
}