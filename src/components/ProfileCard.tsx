import type { User } from '../data/users'
import { useNavigate } from 'react-router-dom'

/**
 * Reusable profile card used in suggestion lists.
 */
export default function ProfileCard({
  user,
  onChat,
}: {
  user: User
  onChat: (id: string) => void
}) {
  const navigate = useNavigate()

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: 'var(--surface-alt)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {user.profilePhoto ? (
            <img
              src={user.profilePhoto}
              alt={user.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>👤</span>
          )}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: '1rem' }}>{user.name}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Language: {user.language}</div>
        </div>
      </div>

      <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
        <div>Knows: {user.whatIKnow.join(', ')}</div>
        <div>Wants: {user.whatIWantToLearn.join(', ')}</div>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <button className="button secondary" onClick={() => navigate(`/profile/${user.id}`)}>
          View Profile
        </button>
        <button className="button" onClick={() => onChat(user.id)}>
          Start Chat
        </button>
      </div>
    </div>
  )
}
