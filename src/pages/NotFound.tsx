import { useLocation } from "wouter";

export default function NotFound() {
  const [, navigate] = useLocation();
  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <div className="text-center max-w-sm">
        <div className="text-8xl mb-4">🔍</div>
        <h1 className="font-display font-bold text-3xl mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>404</h1>
        <p className="text-sm text-gray-500 mb-6 font-body">哎呀，这个页面走丢了！</p>
        <button onClick={() => navigate("/")} className="px-6 py-3 rounded-2xl font-body font-bold text-white" style={{ background: 'oklch(0.68 0.18 40)' }}>
          回到首页 🏠
        </button>
      </div>
    </div>
  );
}
