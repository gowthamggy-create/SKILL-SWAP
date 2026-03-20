import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import { users } from '../data/users'
import { useProfile } from '../context/ProfileContext'

/**
 * Page displaying profiles that match the current user's learning interests.
 */
export default function LearningMatches() {
  const navigate = useNavigate()
  const { profile } = useProfile()

  const matches = useMemo(() => {
    if (!profile) return []

    return users.filter((user) => {
      if (user.id === profile.id) return false
      return user.whatIKnow.some((skill) => profile.skillsWant.includes(skill))
    })
  }, [profile])

  return (
    <main className="screen">
      <div className="header">
        <button className="back-button" onClick={() => navigate('/home')}>
          ← Back to Home
        </button>
        <h1 className="title">Learning Matches</h1>
        <p className="subtitle">Find people who can teach you what you want to learn.</p>
      </div>

      <section className="section">
        {matches.length === 0 ? (
          <p style={{ color: '#555' }}>
            No matches found yet. Update your profile with the skills you'd like to learn to see suggestions.
          </p>
        ) : (
          <div className="suggestion-grid">
            {matches.map((user) => (
              <ProfileCard key={user.id} user={user} onChat={(id) => navigate(`/chat/${id}`)} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
