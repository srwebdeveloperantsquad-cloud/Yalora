import { Component } from 'react'
import { Link } from 'react-router-dom'
// Shows a friendly page instead of a blank screen if a page throws while rendering.
export default class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('Yalora page error:', error, info?.componentStack) }
  render() {
    if (!this.state.error) return this.props.children
    return <div className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="text-4xl">Something slipped.</h1><p className="mt-3">This page did not load properly.</p>
      <div className="mt-6 flex justify-center gap-3"><button onClick={() => location.reload()} className="rounded-full bg-plum px-6 py-3 text-sm font-semibold text-ivory">Reload</button><Link to="/" onClick={() => this.setState({ error: null })} className="rounded-full border border-plum px-6 py-3 text-sm font-semibold">Home</Link></div></div>
  }
}
