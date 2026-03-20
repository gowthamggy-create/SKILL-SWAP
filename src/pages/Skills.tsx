import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const AVAILABLE_SKILLS = [
  'UI/UX',
  'Branding',
  'Motion',
  'Illustration',
  'Product Design',
  'Graphic Design',
  '3D',
]

/**
 * Skill selection screen where users choose skills they know and want to learn.
 */
export default function Skills() {
  const [searchParams] = useSearchParams()
  const mode = searchParams.get('mode') || 'mutual'
  const navigate = useNavigate()

  const [knows, setKnows] = useState<string[]>([])
  const [wants, setWants] = useState<string[]>([])

  const selectedCount = knows.length + wants.length

  const toggle = (value: string, list: string[], setter: (value: string[]) => void) => {
    const next = list.includes(value)
      ? list.filter((item) => item !== value)
      : [...list, value]

    setter(next)
  }

  const canContinue = selectedCount >= 2

  const handleContinue = () => {
    navigate('/matches', { state: { knows, wants, mode } })
  }

  const helpText = useMemo(() => {
    if (mode === 'oneway') {
      return 'Pick what you already know and what you want to learn.'
    }
    return 'Select skills you can teach and skills you want to learn.'
  }, [mode])

  return (
    <main className="screen">
      <header className="header">
        <h1 className="title">Skill selection</h1>
        <p className="subtitle">{helpText}</p>
      </header>

      <section className="card">
        <h2 className="card-title">Skills I Know</h2>
        <div className="tag-row">
          {AVAILABLE_SKILLS.map((skill) => (
            <div
              key={skill}
              className={
                knows.includes(skill) ? 'tag selected' : 'tag'
              }
              onClick={() => toggle(skill, knows, setKnows)}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Skills I Want To Learn</h2>
        <div className="tag-row">
          {AVAILABLE_SKILLS.map((skill) => (
            <div
              key={skill}
              className={
                wants.includes(skill) ? 'tag selected' : 'tag'
              }
              onClick={() => toggle(skill, wants, setWants)}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      <button className="button" onClick={handleContinue} disabled={!canContinue}>
        Find Matches
      </button>

      <p style={{ fontSize: '0.8rem', color: '#777', textAlign: 'center' }}>
        Select at least 2 skills to continue.
      </p>
    </main>
  )
}
