// ============================================================
// DailyRecommendation - 每日课程推荐卡片
// ============================================================
import { useEffect, useState } from 'react';
import { generateDailyPlan, type DailyPlan } from '@/lib/dailyCurriculum';
import { ChevronRight, Clock } from 'lucide-react';

interface DailyRecommendationProps {
  learningProgress: Record<string, number>;
  onStartLesson?: (lessonId: string) => void;
}

export function DailyRecommendation({ learningProgress, onStartLesson }: DailyRecommendationProps) {
  const [dailyPlan, setDailyPlan] = useState<DailyPlan | null>(null);

  useEffect(() => {
    const plan = generateDailyPlan(learningProgress);
    setDailyPlan(plan);
  }, [learningProgress]);

  if (!dailyPlan) return null;

  return (
    <div className="mb-6">
      {/* 每日推荐卡片 */}
      <div
        className="rounded-3xl p-5 shadow-lg border-2 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #FFF7ED 0%, #FFE8CC 100%)',
          borderColor: '#FF9A3C40',
        }}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{dailyPlan.theme.split('')[0] === '彩' ? '🌈' : dailyPlan.theme.includes('数') ? '🔢' : dailyPlan.theme.includes('语') ? '🎵' : dailyPlan.theme.includes('自') ? '🌿' : dailyPlan.theme.includes('音') ? '🎶' : dailyPlan.theme.includes('全') ? '⭐' : '✨'}</span>
            <div>
              <h3 className="font-display font-bold text-lg" style={{ color: '#FF9A3C' }}>
                今日推荐
              </h3>
              <p className="font-body text-sm text-orange-600">{dailyPlan.theme}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 px-3 py-1 rounded-full" style={{ background: '#FFE8CC' }}>
            <Clock className="w-4 h-4" style={{ color: '#FF9A3C' }} />
            <span className="font-body font-bold text-sm" style={{ color: '#FF9A3C' }}>
              {dailyPlan.totalDuration}分钟
            </span>
          </div>
        </div>

        {/* 激励提示 */}
        <p className="font-body text-sm text-orange-700 mb-4 px-3 py-2 rounded-xl" style={{ background: '#FFF0E0' }}>
          {dailyPlan.motivationTip}
        </p>

        {/* 课程列表 */}
        <div className="space-y-2 mb-4">
          {dailyPlan.lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className="flex items-center justify-between p-3 rounded-2xl bg-white border border-orange-100 hover:border-orange-300 transition-all cursor-pointer"
              onClick={() => onStartLesson?.(lesson.id)}
            >
              <div className="flex items-center gap-3 flex-1">
                <span className="text-2xl">{lesson.emoji}</span>
                <div className="flex-1">
                  <p className="font-body font-bold text-sm text-gray-800">{lesson.title_zh}</p>
                  <p className="font-body text-xs text-gray-400">{lesson.title_en}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-number font-bold text-sm text-orange-500">{lesson.duration}分</span>
                <ChevronRight className="w-4 h-4 text-orange-300" />
              </div>
            </div>
          ))}
        </div>

        {/* 开始按钮 */}
        <button
          className="w-full py-3 rounded-2xl font-body font-bold text-white transition-all hover:shadow-lg active:scale-95"
          style={{ background: '#FF9A3C' }}
        >
          开始今日课程 🚀
        </button>
      </div>
    </div>
  );
}
