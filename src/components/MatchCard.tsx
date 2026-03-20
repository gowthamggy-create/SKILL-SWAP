type MatchCardProps = {
  name: string
  teaches: string
  wantsToLearn?: string
  onChat: () => void
}

/**
 * Wireframe card used on the Home screen for matches and learning opportunities.
 */
export default function MatchCard({ name, teaches, wantsToLearn, onChat }: MatchCardProps) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="card-title">{name}</div>
          <p className="card-text">Teaches: {teaches}</p>
          {wantsToLearn ? <p className="card-text">Wants to Learn: {wantsToLearn}</p> : null}
        </div>
      </div>
      <button className="button secondary" onClick={onChat}>
        Start Chat
      </button>
    </div>
  )
}
