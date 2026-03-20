import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ScheduleItem, ScheduleStatus } from '../data/schedules'

const STORAGE_KEY = 'skillSwapSchedules'

function loadSchedules(): ScheduleItem[] {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  try {
    return JSON.parse(raw) as ScheduleItem[]
  } catch {
    return []
  }
}

function saveSchedules(schedules: ScheduleItem[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules))
}

type ScheduleContextValue = {
  schedules: ScheduleItem[]
  createRequest: (item: Omit<ScheduleItem, 'id' | 'status'>) => void
  addSchedule: (item: ScheduleItem) => void
  acceptRequest: (id: string) => void
  rejectRequest: (id: string) => void
  cancelRequest: (id: string) => void
  markCompleted: (id: string) => void
  updateStatus: (id: string, status: ScheduleStatus) => void
  refresh: () => void
}

const ScheduleContext = createContext<ScheduleContextValue | undefined>(undefined)

export function ScheduleProvider({ children }: { children: React.ReactNode }) {
  const [schedules, setSchedules] = useState<ScheduleItem[]>([])

  useEffect(() => {
    setSchedules(loadSchedules())
  }, [])

  const persist = (next: ScheduleItem[]) => {
    setSchedules(next)
    saveSchedules(next)
  }

  const updateStatus = (id: string, status: ScheduleStatus) => {
    persist(
      schedules.map((item) => (item.id === id ? { ...item, status } : item)),
    )
  }

  const createRequest = (item: Omit<ScheduleItem, 'id' | 'status'>) => {
    const newItem: ScheduleItem = {
      ...item,
      id: String(Date.now()) + Math.random().toString(16).slice(2),
      status: 'pending',
    }
    persist([newItem, ...schedules])
  }

  const addSchedule = (item: ScheduleItem) => {
    persist([item, ...schedules])
  }

  const acceptRequest = (id: string) => {
    updateStatus(id, 'scheduled')
  }

  const rejectRequest = (id: string) => {
    updateStatus(id, 'rejected')
  }

  const markCompleted = (id: string) => {
    updateStatus(id, 'completed')
  }

  const refresh = () => {
    const stored = loadSchedules()
    setSchedules(stored)
  }

  // Automatically move scheduled meetings to completed when time passes.
  useEffect(() => {
    const checkDue = () => {
      const now = Date.now()
      const updated: ScheduleItem[] = schedules.map((item) => {
        if (item.status !== 'scheduled') return item
        const when = Date.parse(item.time)
        if (!Number.isNaN(when) && when <= now) {
          return { ...item, status: 'completed' }
        }
        return item
      })
      const changed = updated.some((item, idx) => item.status !== schedules[idx]?.status)
      if (changed) persist(updated)
    }

    checkDue()
    const id = window.setInterval(checkDue, 60_000)
    return () => window.clearInterval(id)
  }, [schedules])

  const cancelRequest = (id: string) => {
    updateStatus(id, 'cancelled')
  }

  const value = useMemo(
    () => ({
      schedules,
      createRequest,
      addSchedule,
      acceptRequest,
      rejectRequest,
      cancelRequest,
      markCompleted,
      updateStatus,
      refresh,
    }),
    [schedules],
  )

  return <ScheduleContext.Provider value={value}>{children}</ScheduleContext.Provider>
}

export function useSchedule() {
  const ctx = useContext(ScheduleContext)
  if (!ctx) throw new Error('useSchedule must be used within ScheduleProvider')
  return ctx
}
