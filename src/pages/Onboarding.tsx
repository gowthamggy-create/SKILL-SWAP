import { useNavigate } from 'react-router-dom'

/**
 * First screen in the flow. Very small and simple wireframe.
 */
export default function Onboarding() {
  const navigate = useNavigate()

  return (
    <main className="screen">
      <header className="header">
        <h1 className="title">Skill Swap</h1>
        <p className="subtitle">Learn. Teach. Exchange Skills.</p>
      </header>
      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ height: 140, background: '#e3e3e3', borderRadius: 12, marginBottom: 16 }} />
        <button className="button" onClick={() => navigate('/login')}>
          Get Started
        </button>
      </div>
    </main>
  )
}
