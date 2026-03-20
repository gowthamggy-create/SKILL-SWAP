/**
 * Dummy chat conversation data.
 * Each conversation is keyed by the other user's id.
 */
export type ChatMessage = {
  id: string
  from: 'me' | 'them'
  text: string
  time: string
}

export type Conversation = {
  userId: string
  lastMessage: string
  lastMessageTime: string
  messages: ChatMessage[]
}

export const conversations: Conversation[] = [
  {
    userId: 'arjun',
    lastMessage: "Let's schedule the session tomorrow",
    lastMessageTime: '10:12 AM',
    messages: [
      { id: '1', from: 'them', text: "Hey! I'm ready to swap skills.", time: '09:58 AM' },
      { id: '2', from: 'me', text: 'Great! When can we meet?', time: '10:10 AM' },
      { id: '3', from: 'them', text: "Let's schedule the session tomorrow", time: '10:12 AM' },
    ],
  },
  {
    userId: 'meera',
    lastMessage: 'Can you teach me UI basics?',
    lastMessageTime: 'Yesterday',
    messages: [
      { id: '1', from: 'them', text: 'Can you teach me UI basics?', time: 'Yesterday' },
      { id: '2', from: 'me', text: 'Sure! What part do you want to start with?', time: 'Yesterday' },
    ],
  },
  {
    userId: 'priya',
    lastMessage: 'Let’s share notes after the session.',
    lastMessageTime: '2 days ago',
    messages: [
      { id: '1', from: 'them', text: 'Let’s share notes after the session.', time: '2 days ago' },
    ],
  },
]
