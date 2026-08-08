import { Component } from "react";
import ErrorState from "../ui/ErrorState";

/** Catches render-time errors so a broken page never blanks the whole app. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled UI error", error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="sb-page">
          <ErrorState
            title="This screen crashed"
            description="An unexpected error occurred while rendering. Retry, or reload the page."
            onRetry={this.handleRetry}
          />
        </div>
      );
    }
    return this.props.children;
  }
}
