import { Component } from 'react'
import type { ReactNode } from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  error: Error | null
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    // You can also log errors to an analytics service here.
    console.error('Uncaught error in component tree:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="screen" style={{ padding: 24 }}>
          <h1 className="title">Something went wrong</h1>
          <p className="subtitle" style={{ marginBottom: 16 }}>
            The app ran into an error while rendering.
          </p>
          <div style={{ padding: 16, background: '#f8d7da', borderRadius: 14, color: '#842029' }}>
            <strong>{this.state.error.name}</strong>: {this.state.error.message}
            <pre style={{ whiteSpace: 'pre-wrap', marginTop: 12 }}>{this.state.error.stack}</pre>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
