type SkillCardProps = {
  title: string
  subtitle: string
  actionLabel: string
  onAction: () => void
}

/**
 * A simple wireframe card to show a skill match or a CTA.
 */
export default function SkillCard({ title, subtitle, actionLabel, onAction }: SkillCardProps) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{subtitle}</p>
      <button className="button secondary" onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  )
}
