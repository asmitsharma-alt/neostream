import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  declare state: State;
  declare props: Readonly<Props>;

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Uncaught error in React tree:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: 24,
          background: '#fafafa',
          color: '#121212',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}>
          <div style={{
            width: 'min(480px, 100%)',
            padding: 26,
            background: '#fff',
            border: '3px solid #121212',
            borderRadius: 24,
            boxShadow: '8px 8px 0 #121212',
            display: 'grid',
            gap: 18,
          }}>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 900, letterSpacing: '-0.04em' }}>
              Something went wrong
            </h1>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, opacity: 0.65 }}>
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                width: '100%',
                height: 52,
                border: '3px solid #121212',
                borderRadius: 18,
                background: '#90f1ef',
                fontWeight: 850,
                fontSize: 16,
                textTransform: 'uppercase',
                cursor: 'pointer',
                boxShadow: '4px 4px 0 #121212',
              }}
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
