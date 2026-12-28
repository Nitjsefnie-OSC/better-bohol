import { Component } from 'react'
import ErrorPage from './ErrorPage.jsx'

// Shows the 500 page if a page crashes, instead of a blank screen.
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <ErrorPage code={500} /> : this.props.children
  }
}
