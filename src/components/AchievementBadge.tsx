// ============================================================
// AchievementBadge - 成就徽章展示组件
// ============================================================
import { ACHIEVEMENTS, getAchievementProgress, getRarityColor } from '@/lib/achievements';
import { type AchievementProgress } from '@/lib/achievements';

interface AchievementBadgeProps {
  achievements: AchievementProgress[];
  stats: Record<string, number>;
}

export function AchievementBadge({ achievements, stats }: AchievementBadgeProps) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = ACHIEVEMENTS.length;

  return (
    <div className="mb-6">
      {/* 成就概览 */}
      <div
        className="rounded-3xl p-5 shadow-lg border-2 mb-4"
        style={{
          background: 'linear-gradient(135deg, #F5F0FF 0%, #F0E6FF 100%)',
          borderColor: '#C77DFF40',
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🏆</span>
            <div>
              <h3 className="font-display font-bold text-lg" style={{ color: '#C77DFF' }}>
                成就徽章
              </h3>
              <p className="font-body text-sm text-purple-600">
                已获得 {unlockedCount} / {totalCount} 个
              </p>
            </div>
          </div>
        </div>

        {/* 进度条 */}
        <div className="w-full h-3 rounded-full bg-purple-200 overflow-hidden mb-4">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${(unlockedCount / totalCount) * 100}%`,
              background: 'linear-gradient(90deg, #C77DFF 0%, #9B59B6 100%)',
            }}
          />
        </div>

        {/* 徽章网格 */}
        <div className="grid grid-cols-4 gap-3">
          {ACHIEVEMENTS.map((achievement) => {
            const progress = achievements.find((a) => a.id === achievement.id);
            const isUnlocked = progress?.unlocked || false;
            const progressPercent = getAchievementProgress(achievement, stats);

            return (
              <div
                key={achievement.id}
                className="relative group"
                title={`${achievement.name_zh} - ${achievement.description_zh}`}
              >
                {/* 徽章 */}
                <div
                  className={`rounded-2xl p-3 text-center transition-all ${
                    isUnlocked ? 'shadow-lg scale-100' : 'opacity-60 scale-95'
                  }`}
                  style={{
                    background: isUnlocked ? achievement.color : '#E8E8E8',
                  }}
                >
                  <div className="text-3xl mb-1">{achievement.emoji}</div>
                  <p className="font-body font-bold text-xs text-white line-clamp-2">
                    {achievement.name_zh}
                  </p>
                </div>

                {/* 悬停提示 */}
                <div
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10"
                  style={{
                    background: 'rgba(0, 0, 0, 0.9)',
                    color: 'white',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <p className="font-bold">{achievement.name_zh}</p>
                  <p className="text-xs opacity-80">{achievement.description_zh}</p>
                  {!isUnlocked && progressPercent > 0 && (
                    <p className="text-xs opacity-80 mt-1">进度: {Math.round(progressPercent)}%</p>
                  )}
                </div>

                {/* 进度环 (未解锁时显示) */}
                {!isUnlocked && progressPercent > 0 && (
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent" style={{
                    borderColor: `${achievement.color}80`,
                    background: `conic-gradient(${achievement.color} ${progressPercent * 3.6}deg, transparent 0deg)`,
                    opacity: 0.3,
                  }} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 最近解锁 */}
      {unlockedCount > 0 && (
        <div className="rounded-2xl p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200">
          <p className="font-body font-bold text-sm text-yellow-800 mb-2">
            ✨ 最近解锁的成就
          </p>
          <div className="flex gap-2 flex-wrap">
            {achievements
              .filter((a) => a.unlocked)
              .slice(-3)
              .map((achievement) => {
                const badge = ACHIEVEMENTS.find((b) => b.id === achievement.id);
                return (
                  <div
                    key={achievement.id}
                    className="px-3 py-1 rounded-full text-sm font-body font-bold text-white"
                    style={{ background: badge?.color }}
                  >
                    {badge?.emoji} {badge?.name_zh}
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
