import { useEffect, useMemo, useState } from 'react'
import { useProfile } from '../context/ProfileContext'
import { useSchedule } from '../context/ScheduleContext'
import { users } from '../data/users'
import type { ScheduleItem, MeetingType } from '../data/schedules'
import ScheduleCard from '../components/ScheduleCard'
import ScheduleRequestCard from '../components/ScheduleRequestCard'

const TABS = ['scheduled', 'requests', 'history'] as const

type TabKey = (typeof TABS)[number]

function TabButton({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={`tab-button ${active ? 'active' : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default function Schedule() {
  const { profile } = useProfile()
  const { schedules, acceptRequest, rejectRequest, cancelRequest } = useSchedule()
  const [activeTab, setActiveTab] = useState<TabKey>('scheduled')

  const userId = profile?.id

  const [exampleRequests, setExampleRequests] = useState<ScheduleItem[]>([])
  const [exampleScheduled, setExampleScheduled] = useState<ScheduleItem[]>([])

  useEffect(() => {
    if (!userId) return

    if (exampleRequests.length === 0) {
      const now = Date.now()
      const others = users.filter((u) => u.id !== userId).slice(0, 3)
      const examples: ScheduleItem[] = others.map((other, index) => {
        const time = new Date(now + (index + 1) * 24 * 60 * 60 * 1000).toISOString()
        const type: MeetingType = index % 2 === 0 ? 'Mutual Learning' : 'One Person Teaching'
        return {
          id: `example-request-${other.id}`,
          senderId: other.id,
          receiverId: userId,
          topic: ['French conversation', 'UI tips', 'Motion basics'][index] ?? 'Learning session',
          time,
          type,
          status: 'pending',
        }
      })
      setExampleRequests(examples)
    }

    if (exampleScheduled.length === 0) {
      const other = users.find((u) => u.id !== userId) ?? users[0]
      const time = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
      setExampleScheduled([
        {
          id: `example-scheduled-${other.id}`,
          senderId: other.id,
          receiverId: userId,
          topic: 'Product design review',
          time,
          type: 'Mutual Learning',
          status: 'scheduled',
        },
      ])
    }
  }, [userId, exampleRequests.length, exampleScheduled.length])

  const scheduled = useMemo(() => {
    if (!userId) return []
    return schedules.filter(
      (item) =>
        item.status === 'scheduled' &&
        (item.senderId === userId || item.receiverId === userId),
    )
  }, [schedules, userId])

  const requestsReceived = useMemo(() => {
    if (!userId) return []
    return schedules.filter((item) => item.status === 'pending' && item.receiverId === userId)
  }, [schedules, userId])

  const requestsSent = useMemo(() => {
    if (!userId) return []
    return schedules.filter((item) => item.status === 'pending' && item.senderId === userId)
  }, [schedules, userId])

  const history = useMemo(() => {
    if (!userId) return []
    return schedules.filter(
      (item) =>
        item.status === 'completed' && (item.senderId === userId || item.receiverId === userId),
    )
  }, [schedules, userId])

  const displayScheduled = useMemo(() => {
    if (!userId) return []
    if (scheduled.length > 0) return scheduled
    return exampleScheduled
  }, [scheduled, exampleScheduled, userId])

  const [localExampleRequests, setLocalExampleRequests] = useState<ScheduleItem[]>([])

  useEffect(() => {
    if (!userId) return
    setLocalExampleRequests(exampleRequests)
  }, [exampleRequests, userId])

  const displayRequestsReceived = useMemo(() => {
    if (!userId) return []
    return [...requestsReceived, ...localExampleRequests]
  }, [requestsReceived, localExampleRequests, userId])

  const handleAcceptExample = (id: string) => {
    const accepted = localExampleRequests.find((item) => item.id === id)
    if (!accepted) return
    setLocalExampleRequests((prev) => prev.filter((item) => item.id !== id))
    setExampleScheduled((prev) => [
      ...prev,
      { ...accepted, status: 'scheduled', id: `example-scheduled-${accepted.id}` },
    ])
  }

  const handleRejectExample = (id: string) => {
    setLocalExampleRequests((prev) => prev.filter((item) => item.id !== id))
  }

  const renderScheduled = () => {
    if (displayScheduled.length === 0) {
      return <p style={{ color: '#555' }}>No scheduled sessions yet.</p>
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {displayScheduled.map((item) => {
          const otherId = item.senderId === userId ? item.receiverId : item.senderId
          const otherUser = users.find((u) => u.id === otherId)
          if (!otherUser) return null
          return <ScheduleCard key={item.id} schedule={item} otherUser={otherUser} />
        })}
      </div>
    )
  }

  const renderRequests = () => {
    if (displayRequestsReceived.length === 0 && requestsSent.length === 0) {
      return <p style={{ color: '#555' }}>No pending requests at the moment.</p>
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {displayRequestsReceived.length > 0 && (
          <div>
            <div className="card-title" style={{ fontSize: '0.95rem', marginBottom: 8 }}>
              Requests received
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {displayRequestsReceived.map((item) => {
                const otherUser = users.find((u) => u.id === item.senderId)
                if (!otherUser) return null
                const isExample = item.id.startsWith('example-')
                return (
                  <ScheduleRequestCard
                    key={item.id}
                    schedule={item}
                    otherUser={otherUser}
                    isReceived
                    onAccept={() => (isExample ? handleAcceptExample(item.id) : acceptRequest(item.id))}
                    onReject={() => (isExample ? handleRejectExample(item.id) : rejectRequest(item.id))}
                  />
                )
              })}
            </div>
          </div>
        )}

        {requestsSent.length > 0 && (
          <div>
            <div className="card-title" style={{ fontSize: '0.95rem', marginBottom: 8 }}>
              Requests sent
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {requestsSent.map((item) => {
                const otherUser = users.find((u) => u.id === item.receiverId)
                if (!otherUser) return null
                return (
                  <ScheduleRequestCard
                    key={item.id}
                    schedule={item}
                    otherUser={otherUser}
                    isReceived={false}
                    onCancel={() => {
                      const confirmed = window.confirm(
                        'Are you sure you want to cancel this meeting request?',
                      )
                      if (!confirmed) return
                      cancelRequest(item.id)
                      // feedback
                      // eslint-disable-next-line no-alert
                      alert('Meeting request cancelled successfully')
                    }}
                  />
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  const renderHistory = () => {
    if (history.length === 0) {
      return <p style={{ color: '#555' }}>No completed sessions yet.</p>
    }

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {history.map((item) => {
          const otherId = item.senderId === userId ? item.receiverId : item.senderId
          const otherUser = users.find((u) => u.id === otherId)
          if (!otherUser) return null
          return <ScheduleCard key={item.id} schedule={item} otherUser={otherUser} />
        })}
      </div>
    )
  }

  return (
    <main className="screen" style={{ paddingBottom: 0 }}>
      <header className="header">
        <h1 className="title">Schedule</h1>
        <p className="subtitle">Manage meeting requests and upcoming sessions.</p>
      </header>

      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', paddingRight: 4, paddingBottom: 12 }}>
          <div className="card">
            {activeTab === 'scheduled' && (
              <>
                <div className="card-title">Scheduled</div>
                <div className="card-text">Upcoming confirmed meetings.</div>
                <div style={{ marginTop: 12 }}>{renderScheduled()}</div>
              </>
            )}

            {activeTab === 'requests' && (
              <>
                <div className="card-title">Requests</div>
                <div className="card-text">Pending meeting requests.</div>
                <div style={{ marginTop: 12 }}>{renderRequests()}</div>
              </>
            )}

            {activeTab === 'history' && (
              <>
                <div className="card-title">History</div>
                <div className="card-text">Completed meetings.</div>
                <div style={{ marginTop: 12 }}>{renderHistory()}</div>
              </>
            )}
          </div>
        </div>

        <footer style={{ display: 'flex', borderTop: '1px solid var(--color-border)' }}>
          <TabButton label="Scheduled" active={activeTab === 'scheduled'} onClick={() => setActiveTab('scheduled')} />
          <TabButton label="Requests" active={activeTab === 'requests'} onClick={() => setActiveTab('requests')} />
          <TabButton label="History" active={activeTab === 'history'} onClick={() => setActiveTab('history')} />
        </footer>
      </div>
    </main>
  )
}
