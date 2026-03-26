// ============================================================
// StarCelebration 星星庆祝动效组件
// 点击正确答案时触发星星飞散效果
// ============================================================
import { useEffect, useState } from 'react';

interface StarItem {
  id: number;
  x: number;
  y: number;
  emoji: string;
  size: number;
  dx: number;
  dy: number;
}

interface StarCelebrationProps {
  active: boolean;
  onComplete?: () => void;
}

const EMOJIS = ['⭐', '🌟', '✨', '💫', '🎉', '🎊', '🌈', '🎈'];

export function StarCelebration({ active, onComplete }: StarCelebrationProps) {
  const [stars, setStars] = useState<StarItem[]>([]);

  useEffect(() => {
    if (!active) return;

    const newStars: StarItem[] = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      x: 30 + Math.random() * 40,
      y: 30 + Math.random() * 40,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      size: 18 + Math.random() * 22,
      dx: (Math.random() - 0.5) * 200,
      dy: -(50 + Math.random() * 150),
    }));

    setStars(newStars);

    const timer = setTimeout(() => {
      setStars([]);
      onComplete?.();
    }, 1400);

    return () => clearTimeout(timer);
  }, [active, onComplete]);

  if (stars.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            fontSize: `${star.size}px`,
            animation: `starFloat 1.4s ease-out forwards`,
            animationDelay: `${Math.random() * 0.2}s`,
          }}
        >
          {star.emoji}
        </div>
      ))}
    </div>
  );
}

export function useStarCelebration() {
  const [celebrating, setCelebrating] = useState(false);

  const celebrate = () => {
    setCelebrating(true);
  };

  const onComplete = () => {
    setCelebrating(false);
  };

  return { celebrating, celebrate, onComplete };
}
