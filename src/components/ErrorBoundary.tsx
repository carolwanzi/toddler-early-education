// ============================================================
// ErrorBoundary 错误边界组件
// ============================================================
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-8" style={{ background: 'oklch(0.985 0.008 85)' }}>
          <div className="text-center max-w-md">
            <div className="text-6xl mb-4">😿</div>
            <h1 className="font-display font-bold text-2xl mb-2" style={{ color: 'oklch(0.35 0.08 45)' }}>
              哎呀，出了点小问题
            </h1>
            <p className="font-body text-gray-500 mb-4">
              别担心，刷新页面就好啦！
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bounce-btn px-6 py-3 rounded-2xl font-body font-bold text-white"
              style={{ background: 'oklch(0.68 0.18 40)' }}
            >
              刷新页面 🔄
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
