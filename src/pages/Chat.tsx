import { Calendar, Phone, User, ArrowLeft } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import ChatBox from '../components/ChatBox'
import { conversations } from '../data/conversations'
import { users } from '../data/users'
import type { Conversation } from '../data/conversations'

/**
 * Chat screen between the current user and a selected conversation partner.
 */
export default function Chat() {
  const navigate = useNavigate()
  const { id } = useParams()
  const location = useLocation()

  const conversation = useMemo(() => {
    const stateConv = (location.state as { conversation?: Conversation })?.conversation
    if (stateConv) return stateConv
    return (
      conversations.find((c) => c.userId === id) ?? {
        userId: id || 'unknown',
        lastMessage: '',
        lastMessageTime: '',
        messages: [],
      }
    )
  }, [location.state, id])

  const user = users.find((u) => u.id === conversation.userId)
  const displayName = user?.name ?? 'Unknown'

  const [messages, setMessages] = useState(conversation.messages)
  const [showRequestSent, setShowRequestSent] = useState(false)

  useEffect(() => {
    const state = location.state as { requestSent?: boolean }
    if (state?.requestSent) {
      setShowRequestSent(true)
      const timeout = window.setTimeout(() => setShowRequestSent(false), 3000)
      // Clear the state so it doesn't re-trigger if the user navigates in/out
      navigate(location.pathname, { replace: true, state: {} })
      return () => window.clearTimeout(timeout)
    }
    return undefined
  }, [location.state, location.pathname, navigate])

  const handleSend = (text: string) => {
    const next = [...messages, { id: String(Date.now()), from: 'me' as const, text, time: 'Now' }]
    setMessages(next)
  }

  const handleCall = () => {
    // Call feature was removed; keep the UI button for future use.
    // eslint-disable-next-line no-alert
    alert('Calling is not available right now.')
  }

  return (
    <main className="screen">
      {showRequestSent ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: '#fff',
              padding: 20,
              borderRadius: 16,
              boxShadow: '0 14px 30px rgba(0,0,0,0.25)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              width: 'min(400px, 90%)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Meeting request sent successfully.</div>
            <button className="button" onClick={() => setShowRequestSent(false)}>
              OK
            </button>
          </div>
        </div>
      ) : null}

      <div className="chat-header">
        <button
          className="button secondary"
          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
          onClick={() => navigate('/chats')}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          className="button secondary"
          style={{ display: 'flex', alignItems: 'center', gap: 10 }}
          onClick={() => navigate(`/profile/${user?.id}`)}
        >
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: 16,
              background: 'var(--surface-alt)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {user?.profilePhoto ? (
              <img
                src={user.profilePhoto}
                alt={user.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <User size={20} />
            )}
          </span>
          <div style={{ textAlign: 'left' }}>
            <div className="title" style={{ margin: 0 }}>{displayName}</div>
            <div className="subtitle" style={{ margin: 0 }}>
              In-app chat only
            </div>
          </div>
        </button>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            className="button secondary"
            onClick={() => navigate(`/schedule/request?with=${user?.id}`)}
          >
            <Calendar size={18} />
          </button>
          <button className="button secondary" onClick={handleCall}>
            <Phone size={18} />
          </button>
        </div>
      </div>

      <ChatBox messages={messages} onSend={handleSend} />
    </main>
  )
}
