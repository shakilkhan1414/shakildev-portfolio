import { Component, type ReactNode } from 'react'

/** Renders `fallback` (nothing by default) if a child throws, e.g. a failed lazy chunk or WebGL init, instead of unmounting the page. */
export class ErrorBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
