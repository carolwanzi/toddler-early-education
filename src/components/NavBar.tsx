// ============================================================
// NavBar 顶部导航栏
// 设计风格: 米白背景，珊瑚橙品牌色，圆润字体
// ============================================================
import { useLocation } from 'wouter';
import { Home, ArrowLeft, Star } from 'lucide-react';
import { useProgress } from '@/contexts/ProgressContext';

interface NavBarProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  mascot?: string;
  color?: string;
}

export function NavBar({ title, subtitle, showBack = false, mascot, color = '#FF9A3C' }: NavBarProps) {
  const [, navigate] = useLocation();
  const { progress } = useProgress();

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{
        background: 'rgba(254, 250, 245, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 154, 60, 0.15)',
      }}
    >
      <div className="container">
        <div className="flex items-center h-14 gap-3">
          {showBack ? (
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 text-sm font-body font-semibold text-orange-500 hover:text-orange-600 transition-colors bounce-btn"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回</span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 bounce-btn"
            >
              <span className="text-2xl">🌟</span>
              <span
                className="font-display font-bold text-lg hidden sm:block"
                style={{ color }}
              >
                小小探索家
              </span>
            </button>
          )}

          {title && (
            <div className="flex-1 flex items-center gap-2 justify-center">
              {mascot && <span className="text-xl">{mascot}</span>}
              <div className="text-center">
                <h1 className="font-display font-bold text-base sm:text-lg" style={{ color }}>
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-gray-400 font-body">{subtitle}</p>
                )}
              </div>
            </div>
          )}

          {!title && <div className="flex-1" />}

          {/* 星星计数 */}
          <div className="flex items-center gap-1">
            {progress.totalStars > 0 && (
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full"
                style={{ background: '#FFF7ED' }}
              >
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-number font-bold text-amber-600">
                  {progress.totalStars}
                </span>
              </div>
            )}
            {!showBack && (
              <button
                onClick={() => navigate('/')}
                className="p-2 rounded-xl hover:bg-orange-50 transition-colors bounce-btn"
              >
                <Home className="w-5 h-5 text-orange-400" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
