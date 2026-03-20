import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Calendar from 'react-calendar'
import { useProfile } from '../context/ProfileContext'
import { useSchedule } from '../context/ScheduleContext'
import { users } from '../data/users'
import { formatDateTime } from '../utils/format'
import 'react-calendar/dist/Calendar.css'

export default function ScheduleRequest() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const receiverId = searchParams.get('with')
  const { profile } = useProfile()
  const { schedules, createRequest } = useSchedule()

  const receiver = useMemo(() => users.find((u) => u.id === receiverId), [receiverId])

  const [topic, setTopic] = useState('')
  const [meetingType, setMeetingType] = useState<'Mutual Learning' | 'One Person Teaching'>('Mutual Learning')

  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedTime, setSelectedTime] = useState('')
  const [confirmedDateTime, setConfirmedDateTime] = useState('')

  const existingMeetings = useMemo(() => {
    if (!profile) return []
    return schedules.filter(
      (item) =>
        item.status === 'scheduled' &&
        (item.senderId === profile.id || item.receiverId === profile.id),
    )
  }, [profile, schedules])

  const meetingsByDate = useMemo(() => {
    const map = new Map<string, typeof existingMeetings>()
    existingMeetings.forEach((item) => {
      const key = new Date(item.time).toDateString()
      const list = map.get(key) ?? []
      map.set(key, [...list, item])
    })
    return map
  }, [existingMeetings])

  const selectedKey = selectedDate.toDateString()
  const meetingsForSelectedDate = meetingsByDate.get(selectedKey) ?? []

  const busyTimes = meetingsForSelectedDate.map((item) => {
    const dt = new Date(item.time)
    return dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })

  const isTimeBusy = selectedTime ? busyTimes.includes(selectedTime) : false

  const canConfirmDateTime = Boolean(selectedDate && selectedTime) && !isTimeBusy
  const canSend = Boolean(profile && receiver && topic && confirmedDateTime)

  const handleSubmit = () => {
    if (!profile || !receiver || !canSend) return
    createRequest({
      senderId: profile.id,
      receiverId: receiver.id,
      topic,
      time: confirmedDateTime,
      type: meetingType,
    })
    navigate(`/chat/${receiver.id}`, { state: { requestSent: true } })
  }

  const handleConfirmDateTime = () => {
    if (!canConfirmDateTime) return
    const [hours, minutes] = selectedTime.split(':')
    const confirmed = new Date(selectedDate)
    confirmed.setHours(Number(hours), Number(minutes), 0, 0)
    setConfirmedDateTime(confirmed.toISOString())
    setIsDatePickerOpen(false)
  }


  if (!profile || !receiver) {
    return (
      <main className="screen">
        <header className="header">
          <h1 className="title">Schedule meeting</h1>
          <p className="subtitle">Select a person to schedule with.</p>
        </header>
        <p style={{ color: '#555' }}>No user selected. Open scheduling from the chat screen.</p>
        <button className="button" onClick={() => navigate('/home')}>
          Back to Home
        </button>
      </main>
    )
  }

  return (
    <main className="screen">
      <header className="header">
        <button className="button secondary" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 className="title">Schedule meeting</h1>
        <p className="subtitle">Request a session with {receiver.name}.</p>
      </header>

      <div className="card">
        <label style={{ display: 'block', marginBottom: 12 }}>
          Topic
          <input
            className="input"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="e.g. French conversation"
          />
        </label>

        <label style={{ display: 'block', marginBottom: 12 }}>
          Meeting time
          <button
            className="button secondary"
            type="button"
            style={{ width: '100%', marginTop: 8 }}
            onClick={() => setIsDatePickerOpen(true)}
          >
            {confirmedDateTime
              ? new Date(confirmedDateTime).toLocaleString()
              : 'Select date & time'}
          </button>
        </label>

        <label style={{ display: 'block' }}>
          Meeting type
          <select
            className="input"
            value={meetingType}
            onChange={(event) => setMeetingType(event.target.value as any)}
          >
            <option value="Mutual Learning">Mutual Learning</option>
            <option value="One Person Teaching">One Person Teaching</option>
          </select>
        </label>
      </div>

      {isDatePickerOpen ? (
        <div
          className="calendar-modal"
          style={{ background: 'rgba(0,0,0,0.65)', zIndex: 1000 }}
        >
          <div className="calendar-container" style={{ maxWidth: 380 }}>
            <div className="calendar-header">
              <h2>Select a date & time</h2>
              <button className="button secondary" onClick={() => setIsDatePickerOpen(false)}>
                Close
              </button>
            </div>
            <Calendar
              value={selectedDate}
              onChange={(value) => {
                if (value instanceof Date) setSelectedDate(value)
              }}
              tileContent={({ date }) => {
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
              }}
            />
            <div style={{ marginTop: 12 }}>
              <div style={{ marginBottom: 8, fontSize: '0.9rem', color: 'var(--muted)' }}>
                Choose a time
              </div>
              <input
                className="input"
                type="time"
                value={selectedTime}
                onChange={(event) => setSelectedTime(event.target.value)}
              />

              {busyTimes.length > 0 ? (
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: 6 }}>
                    Busy slots
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {meetingsForSelectedDate.map((item) => {
                      const otherId = item.senderId === profile?.id ? item.receiverId : item.senderId
                      const otherUser = users.find((u) => u.id === otherId)
                      return (
                        <div
                          key={item.id}
                          style={{
                            padding: 10,
                            borderRadius: 10,
                            background: 'rgba(0,0,0,0.04)',
                            border: '1px solid rgba(0,0,0,0.08)',
                          }}
                        >
                          <div style={{ fontWeight: 600 }}>{formatDateTime(item.time)}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                            {item.topic} • {item.type}
                          </div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                            With {otherUser?.name ?? 'Unknown'}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ) : null}

              {isTimeBusy ? (
                <div style={{ marginTop: 12, color: '#b00', fontSize: '0.9rem' }}>
                  You already have a meeting scheduled at this time. Please choose another time.
                </div>
              ) : null}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 16 }}>
              <button
                className="button secondary"
                type="button"
                onClick={() => setIsDatePickerOpen(false)}
              >
                Cancel
              </button>
              <button
                className="button"
                type="button"
                disabled={!canConfirmDateTime}
                onClick={handleConfirmDateTime}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <button className="button" disabled={!canSend} onClick={handleSubmit}>
        Send Request
      </button>
    </main>
  )
}
