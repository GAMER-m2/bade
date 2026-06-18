export interface TimezoneInfo {
  id: string
  name: string
  timezone: string
  country: string
  region: string
}

export const POPULAR_TIMEZONES: TimezoneInfo[] = [
  // Amérique du Nord
  { id: 'ny', name: 'New York', timezone: 'America/New_York', country: 'USA', region: 'Amérique du Nord' },
  { id: 'la', name: 'Los Angeles', timezone: 'America/Los_Angeles', country: 'USA', region: 'Amérique du Nord' },
  { id: 'chicago', name: 'Chicago', timezone: 'America/Chicago', country: 'USA', region: 'Amérique du Nord' },
  { id: 'denver', name: 'Denver', timezone: 'America/Denver', country: 'USA', region: 'Amérique du Nord' },
  { id: 'toronto', name: 'Toronto', timezone: 'America/Toronto', country: 'Canada', region: 'Amérique du Nord' },
  { id: 'vancouver', name: 'Vancouver', timezone: 'America/Vancouver', country: 'Canada', region: 'Amérique du Nord' },
  { id: 'mexico', name: 'Mexico City', timezone: 'America/Mexico_City', country: 'Mexico', region: 'Amérique du Nord' },

  // Amérique du Sud
  { id: 'sp', name: 'São Paulo', timezone: 'America/Sao_Paulo', country: 'Brésil', region: 'Amérique du Sud' },
  { id: 'ba', name: 'Buenos Aires', timezone: 'America/Argentina/Buenos_Aires', country: 'Argentine', region: 'Amérique du Sud' },
  { id: 'lima', name: 'Lima', timezone: 'America/Lima', country: 'Pérou', region: 'Amérique du Sud' },

  // Europe
  { id: 'lon', name: 'Londres', timezone: 'Europe/London', country: 'UK', region: 'Europe' },
  { id: 'par', name: 'Paris', timezone: 'Europe/Paris', country: 'France', region: 'Europe' },
  { id: 'ber', name: 'Berlin', timezone: 'Europe/Berlin', country: 'Allemagne', region: 'Europe' },
  { id: 'mad', name: 'Madrid', timezone: 'Europe/Madrid', country: 'Espagne', region: 'Europe' },
  { id: 'ams', name: 'Amsterdam', timezone: 'Europe/Amsterdam', country: 'Pays-Bas', region: 'Europe' },
  { id: 'rom', name: 'Rome', timezone: 'Europe/Rome', country: 'Italie', region: 'Europe' },
  { id: 'ath', name: 'Athènes', timezone: 'Europe/Athens', country: 'Grèce', region: 'Europe' },
  { id: 'ist', name: 'Istanbul', timezone: 'Europe/Istanbul', country: 'Turquie', region: 'Europe' },
  { id: 'mos', name: 'Moscou', timezone: 'Europe/Moscow', country: 'Russie', region: 'Europe' },

  // Afrique
  { id: 'cai', name: 'Le Caire', timezone: 'Africa/Cairo', country: 'Égypte', region: 'Afrique' },
  { id: 'joh', name: 'Johannesburg', timezone: 'Africa/Johannesburg', country: 'Afrique du Sud', region: 'Afrique' },
  { id: 'las', name: 'Lagos', timezone: 'Africa/Lagos', country: 'Nigeria', region: 'Afrique' },
  { id: 'nai', name: 'Nairobi', timezone: 'Africa/Nairobi', country: 'Kenya', region: 'Afrique' },

  // Asie
  { id: 'dub', name: 'Dubai', timezone: 'Asia/Dubai', country: 'EAU', region: 'Asie' },
  { id: 'bkk', name: 'Bangkok', timezone: 'Asia/Bangkok', country: 'Thaïlande', region: 'Asie' },
  { id: 'hk', name: 'Hong Kong', timezone: 'Asia/Hong_Kong', country: 'Hong Kong', region: 'Asie' },
  { id: 'sgp', name: 'Singapour', timezone: 'Asia/Singapore', country: 'Singapour', region: 'Asie' },
  { id: 'bng', name: 'Bangkok', timezone: 'Asia/Bangkok', country: 'Thaïlande', region: 'Asie' },
  { id: 'kol', name: 'Mumbai', timezone: 'Asia/Kolkata', country: 'Inde', region: 'Asie' },
  { id: 'shg', name: 'Shanghai', timezone: 'Asia/Shanghai', country: 'Chine', region: 'Asie' },
  { id: 'tyo', name: 'Tokyo', timezone: 'Asia/Tokyo', country: 'Japon', region: 'Asie' },
  { id: 'seo', name: 'Séoul', timezone: 'Asia/Seoul', country: 'Corée du Sud', region: 'Asie' },
  { id: 'bng', name: 'Bangkok', timezone: 'Asia/Bangkok', country: 'Thaïlande', region: 'Asie' },

  // Océanie
  { id: 'syd', name: 'Sydney', timezone: 'Australia/Sydney', country: 'Australie', region: 'Océanie' },
  { id: 'mel', name: 'Melbourne', timezone: 'Australia/Melbourne', country: 'Australie', region: 'Océanie' },
  { id: 'auck', name: 'Auckland', timezone: 'Pacific/Auckland', country: 'Nouvelle-Zélande', region: 'Océanie' },
  { id: 'fij', name: 'Fiji', timezone: 'Pacific/Fiji', country: 'Fiji', region: 'Océanie' },
]

export const getTimezonesByRegion = (region: string): TimezoneInfo[] => {
  return POPULAR_TIMEZONES.filter((tz) => tz.region === region)
}

export const getUniqueRegions = (): string[] => {
  return Array.from(new Set(POPULAR_TIMEZONES.map((tz) => tz.region)))
}

export const getTimeInTimezone = (timezone: string): Date => {
  const date = new Date()
  const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }))
  const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }))
  const offset = tzDate.getTime() - utcDate.getTime()
  return new Date(date.getTime() + offset)
}

export const formatTime = (date: Date, timezone: string, format: '12h' | '24h' = '24h'): string => {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: format === '12h',
  }).format(date)
}