import { useState } from 'react'

type Message = {
  id: string
  text: string
  from: 'me' | 'them'
  time?: string
}

type ChatBoxProps = {
  messages: Message[]
  onSend: (text: string) => void
}

/**
 * Chat box component used in Chat screen.
 * Displays left/right bubbles and an input area.
 */
export default function ChatBox({ messages, onSend }: ChatBoxProps) {
  const [draft, setDraft] = useState('')

  const handleSend = () => {
    const trimmed = draft.trim()
    if (!trimmed) return
    onSend(trimmed)
    setDraft('')
  }

  return (
    <div className="chat-container">
      <div className="chat-window">
        {messages.map((message) => (
          <div key={message.id} className={`bubble ${message.from === 'me' ? 'right' : ''}`}>
            <div>{message.text}</div>
            {message.time ? (
              <div style={{ fontSize: '0.7rem', color: 'var(--muted)', marginTop: 6 }}>{message.time}</div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          className="input input-flex"
          placeholder="Type a message"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              handleSend()
            }
          }}
        />
        <button className="button" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  )
}
