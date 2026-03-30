// ============================================================
// learningStats.ts - 学习数据追踪系统
// 记录宝宝的学习活动、时长、成就等数据
// ============================================================

export interface LearningSession {
  id: string;
  date: string; // YYYY-MM-DD
  module: 'colors' | 'shapes' | 'characters' | 'alphabet' | 'numbers' | 'words' | 'nature' | 'music';
  duration: number; // 秒数
  itemsLearned: string[]; // 学过的项目ID
  timestamp: number; // 时间戳
}

export interface DailyStats {
  date: string;
  totalDuration: number; // 总学习时长（秒）
  charactersLearned: number; // 学过的汉字数
  sessionsCount: number; // 学习次数
  modules: string[]; // 学过的模块
}

export interface WeeklyStats {
  weekStart: string; // 周一日期
  days: DailyStats[];
  totalDuration: number;
  totalCharacters: number;
  averageDailyDuration: number;
  mostActiveDay: string;
}

const STORAGE_KEY = 'baby_learning_sessions';
const STATS_KEY = 'baby_learning_stats';

// 获取所有学习会话
export function getAllSessions(): LearningSession[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

// 添加学习会话
export function addLearningSession(
  module: LearningSession['module'],
  duration: number,
  itemsLearned: string[]
): void {
  const sessions = getAllSessions();
  const today = new Date().toISOString().split('T')[0];

  const newSession: LearningSession = {
    id: `session_${Date.now()}`,
    date: today,
    module,
    duration,
    itemsLearned,
    timestamp: Date.now(),
  };

  sessions.push(newSession);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

// 获取每日统计
export function getDailyStats(date: string): DailyStats {
  const sessions = getAllSessions().filter((s) => s.date === date);

  const totalDuration = sessions.reduce((sum, s) => sum + s.duration, 0);
  const allItems = new Set<string>();
  const modules = new Set<string>();

  sessions.forEach((s) => {
    s.itemsLearned.forEach((item) => allItems.add(item));
    modules.add(s.module);
  });

  return {
    date,
    totalDuration,
    charactersLearned: allItems.size,
    sessionsCount: sessions.length,
    modules: Array.from(modules),
  };
}

// 获取周统计
export function getWeeklyStats(endDate?: string): WeeklyStats {
  const today = new Date(endDate || new Date().toISOString().split('T')[0]);
  const dayOfWeek = today.getDay();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  const days: DailyStats[] = [];
  let totalDuration = 0;
  let totalCharacters = 0;
  let maxDuration = 0;
  let mostActiveDay = '';

  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];

    const dailyStats = getDailyStats(dateStr);
    days.push(dailyStats);

    totalDuration += dailyStats.totalDuration;
    totalCharacters += dailyStats.charactersLearned;

    if (dailyStats.totalDuration > maxDuration) {
      maxDuration = dailyStats.totalDuration;
      mostActiveDay = dateStr;
    }
  }

  return {
    weekStart: weekStart.toISOString().split('T')[0],
    days,
    totalDuration,
    totalCharacters,
    averageDailyDuration: Math.round(totalDuration / 7),
    mostActiveDay,
  };
}

// 获取最近4周的数据
export function getLast4WeeksStats() {
  const weeks = [];
  const today = new Date();

  for (let i = 0; i < 4; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i * 7);
    const dateStr = date.toISOString().split('T')[0];
    weeks.push(getWeeklyStats(dateStr));
  }

  return weeks.reverse();
}

// 格式化时间（秒转分:秒）
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (minutes === 0) return `${secs}秒`;
  return `${minutes}分${secs}秒`;
}

// 获取周几名称
export function getDayName(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return days[date.getDay()];
}

// 获取日期显示格式
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

// 生成模拟数据（用于演示）
export function generateMockData(): void {
  const sessions: LearningSession[] = [];
  const today = new Date();

  // 生成过去14天的数据
  for (let i = 13; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    // 随机生成2-4个学习会话
    const sessionCount = Math.floor(Math.random() * 3) + 2;
    for (let j = 0; j < sessionCount; j++) {
      const modules: LearningSession['module'][] = [
        'colors',
        'shapes',
        'characters',
        'alphabet',
        'numbers',
        'words',
        'nature',
        'music',
      ];
      const randomModule = modules[Math.floor(Math.random() * modules.length)];
      const duration = Math.floor(Math.random() * 600) + 300; // 5-15分钟
      const itemsCount = Math.floor(Math.random() * 5) + 1;
      const items = Array.from({ length: itemsCount }, (_, idx) => `item_${idx}`);

      sessions.push({
        id: `session_${dateStr}_${j}`,
        date: dateStr,
        module: randomModule,
        duration,
        itemsLearned: items,
        timestamp: new Date(dateStr).getTime() + j * 3600000,
      });
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}
