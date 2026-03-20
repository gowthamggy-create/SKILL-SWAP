import type { User } from '../data/users'
import ProfileCard from './ProfileCard'

/**
 * Displays a group of profile suggestions with an optional show more button.
 */
export default function SuggestionSection({
  title,
  users,
  onShowMore,
  onChat,
}: {
  title: string
  users: User[]
  onShowMore: () => void
  onChat: (userId: string) => void
}) {
  const limit = 3
  const itemsToShow = users.slice(0, limit)

  return (
    <section style={{ marginTop: 16 }}>
      <h2 className="card-title">{title}</h2>
      {itemsToShow.length === 0 ? (
        <div className="card">
          <p className="card-text">No suggestions found yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {itemsToShow.map((user) => (
            <ProfileCard key={user.id} user={user} onChat={() => onChat(user.id)} />
          ))}
        </div>
      )}

      {users.length > limit ? (
        <button className="button secondary" onClick={onShowMore}>
          Show more
        </button>
      ) : null}
    </section>
  )
}
