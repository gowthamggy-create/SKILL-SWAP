import type { ScheduleItem } from '../data/schedules'
import type { User } from '../data/users'
import { formatDateTime } from '../utils/format'

export default function ScheduleRequestCard({
  schedule,
  otherUser,
  isReceived,
  onAccept,
  onReject,
  onCancel,
}: {
  schedule: ScheduleItem
  otherUser: User
  isReceived: boolean
  onAccept?: () => void
  onReject?: () => void
  onCancel?: () => void
}) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: 'var(--surface-alt)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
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
          <div style={{ fontWeight: 600 }}>
            {isReceived ? `Request from ${otherUser.name}` : `${otherUser.name}`}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Topic: {schedule.topic}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{formatDateTime(schedule.time)}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: 2 }}>
            Type: {schedule.type}
          </div>
        </div>
      </div>

      {isReceived ? (
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="button" onClick={onAccept}>
            Accept
          </button>
          <button className="button secondary" onClick={onReject}>
            Reject
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Status: Pending</div>
          {onCancel ? (
            <button className="button secondary" onClick={onCancel}>
              Cancel Request
            </button>
          ) : null}
        </div>
      )}
    </div>
  )
}
