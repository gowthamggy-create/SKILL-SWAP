import { useMemo, useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import { useProfile } from '../context/ProfileContext'
import { useSchedule } from '../context/ScheduleContext'
import { users } from '../data/users'
import { formatDateTime } from '../utils/format'

type ScheduleCalendarProps = {
  isOpen: boolean
  onClose: () => void
}

export default function ScheduleCalendar({ isOpen, onClose }: ScheduleCalendarProps) {
  const { profile } = useProfile()
  const { schedules } = useSchedule()
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())

  const userId = profile?.id

  const meetingsByDate = useMemo(() => {
    const map = new Map<string, typeof schedules>()
    if (!userId) return map

    schedules
      .filter((item) =>
        ['scheduled', 'accepted'].includes(item.status) &&
        (item.senderId === userId || item.receiverId === userId),
      )
      .forEach((item) => {
        const key = new Date(item.time).toDateString()
        const existing = map.get(key) ?? []
        map.set(key, [...existing, item])
      })

    return map
  }, [schedules, userId])

  const selectedKey = selectedDate.toDateString()
  const meetingsForSelectedDate = meetingsByDate.get(selectedKey) ?? []

  const tileContent = ({ date }: { date: Date }) => {
    const key = date.toDateString()
    if (!meetingsByDate.has(key)) return null
    return (
      <div
        style={{
          height: 6,
          width: 6,
          borderRadius: '50%',
          background: '#000',
          margin: '4px auto 0',
        }}
      />
    )
  }

  const handleDateChange = (value: any) => {
    if (value instanceof Date) {
      setSelectedDate(value)
    } else if (Array.isArray(value) && value[0] instanceof Date) {
      setSelectedDate(value[0])
    }
  }

  if (!isOpen) return null

  return (
    <div className="calendar-modal">
      <div className="calendar-container">
        <div className="calendar-header">
          <h2>Your schedule</h2>
          <button className="button secondary" onClick={onClose} type="button">
            Close
          </button>
        </div>

        <Calendar
          value={selectedDate}
          onChange={handleDateChange}
          tileContent={tileContent}
        />

        <div style={{ marginTop: 16 }}>
          <h3 style={{ margin: '0 0 8px 0' }}>Meetings on {selectedDate.toDateString()}</h3>
          {meetingsForSelectedDate.length === 0 ? (
            <p style={{ color: 'var(--muted)', margin: 0 }}>No meetings scheduled.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {meetingsForSelectedDate
                .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime())
                .map((item) => {
                  const otherId = item.senderId === userId ? item.receiverId : item.senderId
                  const otherUser = users.find((u) => u.id === otherId)
                  return (
                    <div key={item.id} className="card" style={{ padding: 12 }}>
                      <div style={{ fontWeight: 600 }}>{formatDateTime(item.time)}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--muted)', marginTop: 4 }}>
                        {item.topic}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--muted)', marginTop: 2 }}>
                        with {otherUser?.name ?? 'Unknown'}
                      </div>
                    </div>
                  )
                })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
