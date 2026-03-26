// ============================================================
// ProgressContext — 学习进度追踪
// 使用 localStorage 持久化宝宝的学习记录
// ============================================================
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ModuleProgress {
  visited: boolean;
  stars: number;
  lastVisited?: string;
}

interface ProgressState {
  modules: Record<string, ModuleProgress>;
  totalStars: number;
  streakDays: number;
  lastActiveDate?: string;
}

interface ProgressContextType {
  progress: ProgressState;
  addStar: (moduleId: string) => void;
  markVisited: (moduleId: string) => void;
  resetProgress: () => void;
}

const defaultProgress: ProgressState = {
  modules: {},
  totalStars: 0,
  streakDays: 1,
};

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem('baby-learning-progress');
      return saved ? JSON.parse(saved) : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    localStorage.setItem('baby-learning-progress', JSON.stringify(progress));
  }, [progress]);

  const addStar = (moduleId: string) => {
    setProgress(prev => ({
      ...prev,
      totalStars: prev.totalStars + 1,
      modules: {
        ...prev.modules,
        [moduleId]: {
          ...prev.modules[moduleId],
          visited: true,
          stars: (prev.modules[moduleId]?.stars || 0) + 1,
          lastVisited: new Date().toISOString(),
        },
      },
    }));
  };

  const markVisited = (moduleId: string) => {
    setProgress(prev => ({
      ...prev,
      modules: {
        ...prev.modules,
        [moduleId]: {
          ...prev.modules[moduleId],
          visited: true,
          stars: prev.modules[moduleId]?.stars || 0,
          lastVisited: new Date().toISOString(),
        },
      },
    }));
  };

  const resetProgress = () => {
    setProgress(defaultProgress);
  };

  return (
    <ProgressContext.Provider value={{ progress, addStar, markVisited, resetProgress }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
