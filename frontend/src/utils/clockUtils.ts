/**
 * Utilitaires pour les calculs d'horloge
 */

export const calculateHandRotation = (
  value: number,
  max: number,
  offset: number = 0
): number => {
  return (value / max) * 360 + offset
}

export const getAMPM = (hours: number): string => {
  return hours >= 12 ? 'PM' : 'AM'
}

export const convertTo12Hour = (hours: number): number => {
  return hours % 12 || 12
}

export const formatTimeDigital = (
  hours: number,
  minutes: number,
  seconds: number,
  format24h: boolean = true
): string => {
  const h = format24h ? String(hours).padStart(2, '0') : String(convertTo12Hour(hours)).padStart(2, '0')
  const m = String(minutes).padStart(2, '0')
  const s = String(seconds).padStart(2, '0')
  const period = format24h ? '' : ` ${getAMPM(hours)}`
  return `${h}:${m}:${s}${period}`
}

export const getTimeZoneOffset = (timezone: string): number => {
  const now = new Date()
  const utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }))
  const tzDate = new Date(now.toLocaleString('en-US', { timeZone: timezone }))
  return (tzDate.getTime() - utcDate.getTime()) / (1000 * 60 * 60)
}

export const getTimeDifference = (tz1: string, tz2: string): number => {
  return getTimeZoneOffset(tz1) - getTimeZoneOffset(tz2)
}

export const getDayName = (date: Date, timezone: string): string => {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: timezone,
    weekday: 'long',
  }).format(date)
}

export const getDateString = (date: Date, timezone: string): string => {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: timezone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}