import type { Conversation } from '../data/conversations'
import { useNavigate } from 'react-router-dom'
import { users } from '../data/users'

/**
 * Simple chat list layout for conversations.
 */
export default function ChatList({ conversations }: { conversations: Conversation[] }) {
  const navigate = useNavigate()

  const getUserName = (userId: string) => users.find((u) => u.id === userId)?.name || 'Unknown'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
      {conversations.map((c) => (
        <button
          key={c.userId}
          className="card"
          style={{ textAlign: 'left' }}
          onClick={() => navigate(`/chat/${encodeURIComponent(c.userId)}`, { state: { conversation: c } })}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
            <div style={{ fontWeight: 700 }}>{getUserName(c.userId)}</div>
            <div style={{ fontSize: '0.75rem', color: '#777' }}>{c.lastMessageTime}</div>
          </div>
          <div style={{ marginTop: 6, color: '#555', fontSize: '0.9rem' }}>
            “{c.lastMessage}”
          </div>
        </button>
      ))}
    </div>
  )
}
