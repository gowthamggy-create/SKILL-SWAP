import { useNavigate } from 'react-router-dom'
import type { ScheduleItem } from '../data/schedules'
import type { User } from '../data/users'
import { formatDateTime } from '../utils/format'

export default function ScheduleCard({
  schedule,
  otherUser,
  onClick,
}: {
  schedule: ScheduleItem
  otherUser: User
  onClick?: () => void
}) {
  const navigate = useNavigate()

  return (
    <div className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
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
          cursor: 'pointer',
        }}
        onClick={() => navigate(`/profile/${otherUser.id}`)}
      >
        {otherUser.profilePhoto ? (
          <img
            src={otherUser.profilePhoto}
            alt={otherUser.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>👤</span>
        )}
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600 }}>{otherUser.name}</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: 4 }}>
          Topic: {schedule.topic}
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: 2 }}>
          {formatDateTime(schedule.time)}
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: 6 }}>
          Type: {schedule.type}
        </div>
      </div>

      {onClick ? (
        <button className="button" onClick={onClick}>
          Details
        </button>
      ) : null}
    </div>
  )
}
