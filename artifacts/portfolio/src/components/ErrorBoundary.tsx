import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="flex min-h-[100dvh] items-center justify-center bg-ink px-6 text-center">
        <div className="max-w-md">
          <p className="eyebrow">Runtime error</p>
          <h1 className="mt-3 text-2xl font-semibold text-fg">Something went wrong rendering this page.</h1>
          <p className="mt-2 text-sm text-fg-muted">Reload to try again.</p>
          <button type="button" className="btn-primary mt-6" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
