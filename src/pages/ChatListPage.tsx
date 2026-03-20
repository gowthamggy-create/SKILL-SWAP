import ChatList from '../components/ChatList'
import { conversations } from '../data/conversations'

/**
 * Screen showing an overview of all conversations.
 */
export default function ChatListPage() {
  return (
    <main className="screen">
      <header className="header">
        <h1 className="title">Messages</h1>
        <p className="subtitle">Tap a conversation to open chat.</p>
      </header>

      <ChatList conversations={conversations} />
    </main>
  )
}
