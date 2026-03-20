import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileCard from '../components/ProfileCard'
import { users } from '../data/users'

export default function Discover() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const normalized = query.trim().toLowerCase()

  const suggestions = useMemo(() => {
    if (!normalized) return []
    const matches = users.filter((user) =>
      user.whatIKnow.some((skill) => skill.toLowerCase().includes(normalized)),
    )
    return matches
  }, [normalized])

  const topics = useMemo(() => {
    const all = users.flatMap((user) => user.whatIKnow)
    const unique = Array.from(new Set(all))
    return unique.slice(0, 10)
  }, [])

  return (
    <main className="screen">
      <div className="header" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <button className="button secondary" onClick={() => navigate('/home')}>
          ← Back
        </button>
        <h1 className="title" style={{ margin: 0, flex: 1, textAlign: 'center' }}>
          Discover
        </h1>
        <div style={{ width: 92 }} />
      </div>

      <div className="card">
        <input
          className="input"
          placeholder="Search topics, skills, or people"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {normalized ? (
        <section className="card" style={{ padding: 16 }}>
          <h2 className="card-title">People who know "{query}"</h2>
          {suggestions.length === 0 ? (
            <p style={{ color: '#555' }}>No matches yet. Try a different topic.</p>
          ) : (
            <div className="tag-row" style={{ flexDirection: 'column', gap: 10 }}>
              {suggestions.map((user) => (
                <ProfileCard
                  key={user.id}
                  user={user}
                  onChat={(id) => navigate(`/chat/${id}`)}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="card">
          <h2 className="card-title">Suggested topics</h2>
          <div className="tag-row">
            {topics.map((topic) => (
              <button
                key={topic}
                className="tag"
                onClick={() => setQuery(topic)}
                type="button"
              >
                {topic}
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
