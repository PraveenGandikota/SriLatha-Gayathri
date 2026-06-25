import { Component, type ErrorInfo, type ReactNode } from 'react'
import { ErrorState } from './States'

interface Props {
  children: ReactNode
}
interface State {
  hasError: boolean
}

/** App-level error boundary so a render error shows a friendly message,
 *  never a blank white screen. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In production this could be reported to a logging service.
    console.error('Unexpected application error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-site py-20">
          <ErrorState />
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
