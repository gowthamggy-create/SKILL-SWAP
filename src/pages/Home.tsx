import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import SuggestionSection from '../components/SuggestionSection'
import SearchBar from '../components/SearchBar'
import ScheduleCalendar from '../components/ScheduleCalendar'
import { users } from '../data/users'
import { useProfile } from '../context/ProfileContext'
import { useSchedule } from '../context/ScheduleContext'
import type { ScheduleItem } from '../data/schedules'

/**
 * Home screen showing mutual matches and learning opportunities.
 * Uses stored profile info to generate suggestions.
 */
export default function Home() {
  const navigate = useNavigate()
  const { profile } = useProfile()
  const { schedules, addSchedule } = useSchedule()
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  useEffect(() => {
    if (!profile) {
      navigate('/setup')
    }
  }, [navigate, profile])

  useEffect(() => {
    if (!profile) return

    const hasExample = schedules.some((item) => item.id.startsWith('example-'))
    if (hasExample) return

    const makeDate = (daysAhead: number, hour: number, minute: number) => {
      const date = new Date()
      date.setDate(date.getDate() + daysAhead)
      date.setHours(hour, minute, 0, 0)
      return date.toISOString()
    }

    const examples: ScheduleItem[] = [
      {
        id: 'example-lang-practice',
        senderId: profile.id,
        receiverId: 'priya',
        topic: 'French conversation practice',
        time: makeDate(1, 18, 0),
        type: 'One Person Teaching',
        status: 'scheduled',
      },
      {
        id: 'example-design-review',
        senderId: profile.id,
        receiverId: 'clara',
        topic: 'UI/UX design review',
        time: makeDate(2, 14, 30),
        type: 'Mutual Learning',
        status: 'scheduled',
      },
      {
        id: 'example-coding-session',
        senderId: profile.id,
        receiverId: 'diego',
        topic: 'JavaScript practice session',
        time: makeDate(3, 16, 0),
        type: 'One Person Teaching',
        status: 'scheduled',
      },
    ]

    examples.forEach((item) => addSchedule(item))
  }, [profile, schedules, addSchedule])

  const suggestions = useMemo(() => {
    if (!profile) return { mutual: [], learning: [] }

    const currentUserId = profile.id

    const mutual = users.filter((other) => {
      if (other.id === currentUserId) return false
      const teachesWhatIWant = other.whatIKnow.some((skill) => profile.skillsWant.includes(skill))
      const wantsWhatIKnow = other.whatIWantToLearn.some((skill) => profile.skillsKnow.includes(skill))
      return teachesWhatIWant && wantsWhatIKnow
    })

    const learning = users.filter((other) => {
      if (other.id === currentUserId) return false
      const teachesWhatIWant = other.whatIKnow.some((skill) => profile.skillsWant.includes(skill))
      const isMutual = mutual.some((u) => u.id === other.id)
      return teachesWhatIWant && !isMutual
    })

    return { mutual, learning }
  }, [profile])

  if (!profile) return null

  return (
    <main className="screen">
      <header className="header" style={{ gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--muted)' }}>
              Welcome back,
            </div>
            <div className="title" style={{ margin: 0 }}>
              {profile.fullName || 'Learner'}
            </div>
          </div>

          <button
            className="button secondary"
            style={{ width: 52, height: 52, borderRadius: 16, padding: 0 }}
            onClick={() => navigate('/profile')}
          >
            {profile.photo ? (
              <img
                src={profile.photo}
                alt="Profile"
                style={{ width: '100%', height: '100%', borderRadius: 16, objectFit: 'cover' }}
              />
            ) : (
              <span style={{ fontSize: 18 }}>👤</span>
            )}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <SearchBar />
          </div>

          <button
            className="button secondary"
            style={{ width: 44, height: 44, borderRadius: 14, padding: 0 }}
            type="button"
            onClick={() => setIsCalendarOpen(true)}
            aria-label="Open calendar"
          >
            <Calendar size={18} />
          </button>
        </div>
      </header>

      <SuggestionSection
        title="Mutual Matches"
        users={suggestions.mutual}
        onShowMore={() => navigate('/mutual-matches')}
        onChat={(id) => {
          void navigate(`/chat/${id}`)
        }}
      />

      <SuggestionSection
        title="Learning Suggestions"
        users={suggestions.learning}
        onShowMore={() => navigate('/learning-matches')}
        onChat={(id) => {
          void navigate(`/chat/${id}`)
        }}
      />

      <ScheduleCalendar isOpen={isCalendarOpen} onClose={() => setIsCalendarOpen(false)} />
    </main>
  )
}
