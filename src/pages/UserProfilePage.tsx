import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { users } from '../data/users'
import { useProfile } from '../context/ProfileContext'

/**
 * Public user profile view. Click from suggestion cards.
 */
export default function UserProfilePage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { profile } = useProfile()

  const profileAsUser = useMemo(() => {
    if (!id) return null

    if (id === 'me' && profile) {
      return {
        id: profile.id,
        name: profile.fullName,
        profilePhoto: profile.photo,
        language: profile.language,
        whatIKnow: profile.skillsKnow,
        whatIWantToLearn: profile.skillsWant,
      }
    }

    const other = users.find((u) => u.id === id)
    return other ?? null
  }, [id, profile])

  if (!profileAsUser) {
    return (
      <main className="screen">
        <header className="header">
          <h1 className="title">Profile</h1>
        </header>
        <div className="card">
          <p className="card-text">User not found.</p>
        </div>
      </main>
    )
  }

  const handleChat = () => {
    if (!id) return
    navigate(`/chat/${id}`)
  }

  return (
    <main className="screen">
      <header className="header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="button secondary" onClick={() => navigate(-1)}>
            Back
          </button>
          <div>
            <h1 className="title">{profileAsUser.name}</h1>
            <p className="subtitle">Profile details</p>
          </div>
          <div style={{ width: 60 }} />
        </div>
      </header>

      <section className="card">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 18,
              background: '#e3e3e3',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {profileAsUser.profilePhoto ? (
              <img
                src={profileAsUser.profilePhoto}
                alt={profileAsUser.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <span style={{ color: '#777', fontSize: '0.85rem' }}>Photo</span>
            )}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>{profileAsUser.name}</div>
            <div style={{ fontSize: '0.85rem', color: '#555', marginTop: 4 }}>
              Language: {profileAsUser.language}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 12, fontSize: '0.9rem', color: '#555' }}>
          <div style={{ marginBottom: 6 }}>
            <strong>Knows:</strong> {profileAsUser.whatIKnow.join(', ')}
          </div>
          <div>
            <strong>Wants to learn:</strong> {profileAsUser.whatIWantToLearn.join(', ')}
          </div>
        </div>

        <button className="button" onClick={handleChat} style={{ marginTop: 12 }}>
          Start Chat
        </button>
      </section>
    </main>
  )
}
