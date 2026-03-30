// ============================================================
// useSwipe Hook - 手机滑动手势识别
// 支持上下左右滑动检测，用于汉字卡片切换
// ============================================================

import { useRef, useCallback, useEffect } from 'react';

interface SwipeConfig {
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number; // 最小滑动距离（像素）
}

export function useSwipe(config: SwipeConfig) {
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);
  const threshold = config.threshold || 50;

  const handleTouchStart = useCallback((e: TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
    touchStartY.current = e.changedTouches[0].screenY;
  }, []);

  const handleTouchEnd = useCallback((e: TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
    touchEndY.current = e.changedTouches[0].screenY;
    handleSwipe();
  }, []);

  const handleSwipe = useCallback(() => {
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;

    // 判断是否是有效的滑动（垂直或水平）
    if (Math.abs(diffX) > Math.abs(diffY)) {
      // 水平滑动
      if (Math.abs(diffX) > threshold) {
        if (diffX > 0) {
          config.onSwipeLeft?.();
        } else {
          config.onSwipeRight?.();
        }
      }
    } else {
      // 垂直滑动
      if (Math.abs(diffY) > threshold) {
        if (diffY > 0) {
          config.onSwipeUp?.();
        } else {
          config.onSwipeDown?.();
        }
      }
    }
  }, [config, threshold]);

  return { handleTouchStart, handleTouchEnd };
}

// 为元素绑定滑动事件的辅助函数
export function attachSwipeListener(
  element: HTMLElement | null,
  config: SwipeConfig
) {
  if (!element) return;

  const { handleTouchStart, handleTouchEnd } = useSwipe(config);

  element.addEventListener('touchstart', handleTouchStart as EventListener);
  element.addEventListener('touchend', handleTouchEnd as EventListener);

  return () => {
    element.removeEventListener('touchstart', handleTouchStart as EventListener);
    element.removeEventListener('touchend', handleTouchEnd as EventListener);
  };
}
