import React from "react";

import "./ErrorBoundary.css";

// If a page crashes, show a friendly message instead of a blank screen.
// Plain links (not <Link>) are used on purpose: they reload the site, which clears the problem.
class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  // moving to another page gives it a fresh start
  componentDidUpdate(previous) {
    if (this.state.failed && previous.page !== this.props.page) this.setState({ failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="appError" role="alert">
        <span className="appErrorIcon" aria-hidden="true">!</span>
        <h1>Something went wrong</h1>
        <p>This page could not be shown. Your cart and orders are safe.</p>
        <div className="appErrorActions">
          <button onClick={() => window.location.reload()}>Try again</button>
          <a href="/">Go to home</a>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
