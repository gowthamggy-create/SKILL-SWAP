import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

type LoginProps = {
  isSignup?: boolean
}

/**
 * Login / Signup wireframe screen.
 * Requires both ID and password before navigating.
 */
export default function Login({ isSignup }: LoginProps) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!username.trim() || !password.trim()) {
      setError('Please enter both ID and Password.')
      return
    }
    setError('')
    navigate('/setup')
  }

  return (
    <main className="screen">
      <header className="header">
        <h1 className="title">{isSignup ? 'Create account' : 'Welcome back'}</h1>
        <p className="subtitle">
          {isSignup
            ? 'Sign up and start swapping skills privately.'
            : 'Sign in to continue swapping skills.'}
        </p>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <input
          className="input"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error ? (
          <div style={{ color: '#a00', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>
        ) : null}

        <button className="button" type="submit">
          {isSignup ? 'Sign up' : 'Login'}
        </button>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 4, paddingTop: 10 }}>
          {isSignup ? (
            <>
              <span style={{ color: '#555', fontSize: '0.9rem' }}>Already have an account?</span>
              <span className="link" onClick={() => navigate('/login')}>
                Login
              </span>
            </>
          ) : (
            <>
              <span style={{ color: '#555', fontSize: '0.9rem' }}>New here?</span>
              <span className="link" onClick={() => navigate('/signup')}>
                Sign up
              </span>
            </>
          )}
        </div>
      </form>
    </main>
  )
}
