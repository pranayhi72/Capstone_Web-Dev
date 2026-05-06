import React from 'react'

export default class ErrorBoundary extends React.Component {
  state = { broken: false }

  static getDerivedStateFromError() {
    return { broken: true }
  }

  render() {
    if (this.state.broken) {
      return (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <h2>Something went wrong 😕</h2>
          <p style={{ marginTop: '10px', color: '#666' }}>Try refreshing the page.</p>
          <button
            className="btn-orange"
            style={{ marginTop: '20px' }}
            onClick={() => window.location.reload()}
          >
            Refresh
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
