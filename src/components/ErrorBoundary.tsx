import { Component, type ReactNode, type ErrorInfo } from "react";

interface Props { children: ReactNode }
interface State { hasError: boolean; error?: Error }

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-8" style={{ background: 'oklch(0.985 0.008 85)' }}>
          <div className="text-center max-w-sm">
            <div className="text-6xl mb-4">😢</div>
            <h2 className="font-display font-bold text-xl mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>哎呀，出了点小问题</h2>
            <p className="text-sm text-gray-500 mb-4 font-body">别担心，刷新页面试试看！</p>
            <button onClick={() => window.location.reload()} className="px-6 py-3 rounded-2xl font-body font-bold text-white" style={{ background: 'oklch(0.68 0.18 40)' }}>
              刷新页面
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
