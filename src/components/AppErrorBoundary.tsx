import { Component, type ReactNode } from 'react'
import { SITE_PROFILE } from '@/lib/portfolio-data'

type AppErrorBoundaryProps = {
  children: ReactNode
}

type AppErrorBoundaryState = {
  error: Error | null
}

class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = {
    error: null,
  }

  static getDerivedStateFromError(error: Error): AppErrorBoundaryState {
    return { error }
  }

  render() {
    if (!this.state.error) {
      return this.props.children
    }

    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="max-w-lg rounded-lg border bg-card p-8 text-center">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary/80">
            Something broke
          </div>
          <h1 className="mb-4 text-3xl font-bold">The portfolio hit an unexpected client error.</h1>
          <p className="mb-6 text-sm text-muted-foreground">
            Try reloading the page. If the issue continues, you can send me a quick note.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              onClick={() => {
                this.setState({ error: null })
                window.location.reload()
              }}
            >
              Reload page
            </button>
            <a
              href={SITE_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-accent"
              data-umami-event="profile-link-click"
              data-umami-event-platform="linkedin"
              data-umami-event-placement="error-fallback"
            >
              Contact me on LinkedIn
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{this.state.error.message}</p>
        </div>
      </div>
    )
  }
}

export default AppErrorBoundary
