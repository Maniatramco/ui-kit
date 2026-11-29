import * as React from "react";
import { PageState } from "../page/PageHeader";

type Props = {
  children: React.ReactNode;
  /** Called once per caught error, for the app's own logging. */
  onError?: (error: unknown, info: React.ErrorInfo) => void;
  title?: string;
  message?: string;
};

type State = { error: unknown };

/** Catches a render error and shows a plain-language error state with a reload, never a stack trace. */
export class AppErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: unknown): State {
    return { error };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    this.props.onError?.(error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <PageState
          kind="error"
          title={this.props.title ?? "Something went wrong on this page"}
          message={this.props.message ?? "Reload the page to try again. Your saved work is not affected."}
          action={{ label: "Reload page", onClick: () => window.location.reload() }}
        />
      );
    }
    return this.props.children;
  }
}
