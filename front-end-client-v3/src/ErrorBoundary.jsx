import React from 'react'

// Capture toute erreur de rendu et l'affiche à l'écran au lieu d'une page noire.
// Indispensable sur mobile/PWA où la console n'est pas accessible.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null, info: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    this.setState({ info })
    // eslint-disable-next-line no-console
    console.error('[EyesPay crash]', error, info)
  }

  handleReset = () => {
    this.setState({ error: null, info: null })
  }

  handleReload = () => {
    window.location.reload()
  }

  handleClearAndReload = () => {
    try {
      localStorage.clear()
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister()))
      }
    } catch {}
    setTimeout(() => window.location.reload(), 200)
  }

  render() {
    if (!this.state.error) return this.props.children

    const err = this.state.error
    const msg = err?.message || String(err)
    const stack = err?.stack || ''
    const comp = this.state.info?.componentStack || ''

    return (
      <div style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: '#0b1a12', color: '#fff',
        fontFamily: 'Inter, system-ui, sans-serif',
        padding: 'calc(env(safe-area-inset-top,24px) + 20px) 18px 24px',
        overflowY: 'auto', WebkitOverflowScrolling: 'touch',
      }}>
        <div style={{ fontSize: 34, marginBottom: 8 }}>💥</div>
        <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: -0.4 }}>Une erreur est survenue</div>
        <div style={{ marginTop: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
          L'écran a planté. Voici le détail technique (capture d'écran utile) :
        </div>

        <div style={{
          marginTop: 16, padding: 14, borderRadius: 14,
          background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.3)',
          fontSize: 13, fontWeight: 700, color: '#fda4af', wordBreak: 'break-word',
        }}>
          {msg}
        </div>

        {stack && (
          <pre style={{
            marginTop: 12, padding: 12, borderRadius: 12,
            background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.08)',
            fontSize: 10.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.7)',
            whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxHeight: 220, overflow: 'auto',
            fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          }}>{stack}</pre>
        )}

        {comp && (
          <pre style={{
            marginTop: 10, padding: 12, borderRadius: 12,
            background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.08)',
            fontSize: 10.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.55)',
            whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxHeight: 180, overflow: 'auto',
            fontFamily: 'JetBrains Mono, ui-monospace, monospace',
          }}>{comp}</pre>
        )}

        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={this.handleReload} style={{
            height: 52, borderRadius: 14, border: 'none',
            background: 'linear-gradient(135deg, #4ade80, #16a34a)', color: '#041a0d',
            fontSize: 15, fontWeight: 800, cursor: 'pointer',
          }}>Recharger la page</button>
          <button onClick={this.handleClearAndReload} style={{
            height: 48, borderRadius: 14, border: '1px solid rgba(255,255,255,0.15)',
            background: 'transparent', color: 'rgba(255,255,255,0.8)',
            fontSize: 14, fontWeight: 700, cursor: 'pointer',
          }}>Réinitialiser (déconnexion + cache)</button>
        </div>
      </div>
    )
  }
}
