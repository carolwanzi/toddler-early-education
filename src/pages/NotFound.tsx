// ============================================================
// NotFound 404 页面
// ============================================================
import { useLocation } from 'wouter';

export default function NotFound() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <div className="text-center max-w-md">
        <div className="text-8xl mb-4 float-anim">🦊</div>
        <h1 className="font-display font-bold text-3xl mb-2" style={{ color: 'oklch(0.35 0.08 45)' }}>
          哎呀，迷路啦！
        </h1>
        <p className="font-body text-gray-500 mb-6">
          小狐狸找不到这个页面了，我们回家吧！
        </p>
        <button
          onClick={() => navigate('/')}
          className="bounce-btn px-8 py-3 rounded-2xl font-body font-bold text-white shadow-lg"
          style={{ background: 'oklch(0.68 0.18 40)' }}
        >
          回到首页 🏠
        </button>
      </div>
    </div>
  );
}
