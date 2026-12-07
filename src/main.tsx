import { Component, ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('TryCodeQuest runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#070B1A',
            color: '#F1F5F9',
            fontFamily: 'system-ui, sans-serif',
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>
            Something went wrong loading TryCodeQuest
          </h1>
          <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '16px' }}>
            Try refreshing the page or resetting saved browser data.
          </p>
          <button
            type="button"
            onClick={() => {
              try {
                window.localStorage.removeItem('trycodequest_state_v2');
              } catch {
                // ignore
              }
              window.location.reload();
            }}
            style={{
              background: '#38BDF8',
              color: '#070B1A',
              fontWeight: 700,
              border: 'none',
              padding: '10px 18px',
              borderRadius: '8px',
              cursor: 'pointer',
            }}
          >
            Reset &amp; Reload
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
