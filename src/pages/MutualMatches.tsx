import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import { users } from '../data/users'
import { useProfile } from '../context/ProfileContext'

/**
 * Full list view of mutual matches.
 */
export default function MutualMatches() {
  const navigate = useNavigate()
  const { profile } = useProfile()

  const mutual = useMemo(() => {
    if (!profile) return []

    const currentUserId = profile.id

    return users.filter((other) => {
      if (other.id === currentUserId) return false
      const teachesWhatIWant = other.whatIKnow.some((skill) => profile.skillsWant.includes(skill))
      const wantsWhatIKnow = other.whatIWantToLearn.some((skill) => profile.skillsKnow.includes(skill))
      return teachesWhatIWant && wantsWhatIKnow
    })
  }, [profile])

  return (
    <main className="screen">
      <header className="header">
        <h1 className="title">Mutual Matches</h1>
        <p className="subtitle">People who want what you teach and teach what you want.</p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', flex: 1 }}>
        {mutual.length === 0 ? (
          <div className="card">
            <p className="card-text">No mutual matches found yet.</p>
          </div>
        ) : (
          mutual.map((user) => (
            <ProfileCard
              key={user.id}
              user={user}
              onChat={(id) => {
                void navigate(`/chat/${id}`)
              }}
            />
          ))
        )}
      </div>
    </main>
  )
}
