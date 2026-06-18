import { create } from 'zustand'

interface TimeZoneItem {
  id: string
  name: string
  timezone: string
}

interface ClockStore {
  timeZones: TimeZoneItem[]
  addTimeZone: (tz: TimeZoneItem) => void
  removeTimeZone: (id: string) => void
  updateTimeZone: (id: string, tz: Partial<TimeZoneItem>) => void
  setTimeZones: (timeZones: TimeZoneItem[]) => void
}

const defaultTimeZones: TimeZoneItem[] = [
  { id: '1', name: 'New York', timezone: 'America/New_York' },
  { id: '2', name: 'Londres', timezone: 'Europe/London' },
  { id: '3', name: 'Paris', timezone: 'Europe/Paris' },
  { id: '4', name: 'Tokyo', timezone: 'Asia/Tokyo' },
]

export const useClockStore = create<ClockStore>((set) => ({
  timeZones: defaultTimeZones,
  addTimeZone: (tz) =>
    set((state) => ({
      timeZones: [...state.timeZones, tz],
    })),
  removeTimeZone: (id) =>
    set((state) => ({
      timeZones: state.timeZones.filter((tz) => tz.id !== id),
    })),
  updateTimeZone: (id, updates) =>
    set((state) => ({
      timeZones: state.timeZones.map((tz) => (tz.id === id ? { ...tz, ...updates } : tz)),
    })),
  setTimeZones: (timeZones) => set({ timeZones }),
}))