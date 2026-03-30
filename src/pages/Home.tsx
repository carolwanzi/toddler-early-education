// ============================================================
// Home 首页
// 设计风格: 日式水彩插画清新风
// 布局: 大英雄区 + 每日推荐 + 成就展示 + 五大模块卡片 + 使用说明
// ============================================================
import { useLocation } from 'wouter';
import { modules } from '@/lib/content';
import { NavBar } from '@/components/NavBar';
import { useProgress } from '@/contexts/ProgressContext';
import { DailyRecommendation } from '@/components/DailyRecommendation';
import { AchievementBadge } from '@/components/AchievementBadge';
import { ACHIEVEMENTS } from '@/lib/achievements';
import { Sparkles, Clock, Star, Trophy, BarChart3 } from 'lucide-react';

const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/309915135634342277/KJ84yzxw4zngwpBj9v7XJJ/hero-banner-Uen7byKyNUKUM7rGr63WMY.webp';

export default function Home() {
  const [, navigate] = useLocation();
  const { progress } = useProgress();

  // 转换进度数据为学习统计
  const learningProgress = {
    'colors-shapes': progress.modules['colors-shapes']?.stars || 0,
    'numbers': progress.modules['numbers']?.stars || 0,
    'words-songs': progress.modules['words-songs']?.stars || 0,
    'nature': progress.modules['nature']?.stars || 0,
    'music': progress.modules['music']?.stars || 0,
  };

  // 生成成就进度
  const achievementProgress = ACHIEVEMENTS.map((achievement) => ({
    id: achievement.id,
    unlocked: progress.totalStars >= 10, // 简化逻辑：获得10个星星就解锁成就
    progress: 0,
  }));

  const stats = {
    colors_completed: progress.modules['colors-shapes']?.stars || 0,
    shapes_completed: progress.modules['colors-shapes']?.stars || 0,
    numbers_completed: progress.modules['numbers']?.stars || 0,
    characters_completed: progress.modules['colors-shapes']?.stars || 0,
    animals_completed: progress.modules['nature']?.stars || 0,
    songs_completed: progress.modules['words-songs']?.stars || 0,
    rhythms_completed: progress.modules['music']?.stars || 0,
    rhythms_total: 4,
    total_stars: progress.totalStars,
  };

  return (
    <div className="min-h-screen watercolor-bg" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <NavBar />

      {/* Hero Section */}
      <section className="container pt-6 pb-4">
        <div
          className="relative rounded-3xl overflow-hidden shadow-lg"
          style={{
            background: 'linear-gradient(135deg, oklch(0.97 0.02 85) 0%, oklch(0.95 0.03 90) 100%)',
            border: '1px solid oklch(0.92 0.02 85)',
          }}
        >
          {/* 背景图 */}
          <div className="absolute top-0 right-0 w-3/5 h-full overflow-hidden">
            <img
              src={HERO_IMAGE}
              alt="小小探索家的朋友们"
              className="w-full h-full object-cover object-left"
              style={{ opacity: 0.92 }}
            />
          </div>

          {/* 文字内容 */}
          <div className="relative z-10 p-6 sm:p-8 max-w-xs sm:max-w-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl float-anim">🌟</span>
              <span
                className="text-xs font-body font-bold px-3 py-1 rounded-full"
                style={{ background: 'oklch(0.68 0.18 40)', color: 'white' }}
              >
                3岁宝宝专属
              </span>
            </div>
            <h1
              className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-1"
              style={{ color: 'oklch(0.35 0.08 45)' }}
            >
              小小探索家
            </h1>
            <p
              className="font-display text-lg sm:text-xl mb-1"
              style={{ color: 'oklch(0.55 0.06 45)' }}
            >
              Little Explorer
            </p>
            <p className="text-sm font-body text-amber-700 mb-5 leading-relaxed">
              和爸爸妈妈一起<br />
              探索奇妙的学习世界！
            </p>

            {/* 进度展示 */}
            {progress.totalStars > 0 && (
              <div
                className="flex items-center gap-2 mb-4 px-3 py-2 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(4px)' }}
              >
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="font-body font-bold text-sm text-amber-700">
                  已获得 {progress.totalStars} 颗星星！
                </span>
                <span className="text-yellow-400">{'⭐'.repeat(Math.min(progress.totalStars, 5))}</span>
              </div>
            )}

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => navigate('/colors-shapes')}
                className="bounce-btn px-5 py-2.5 rounded-2xl font-body font-bold text-white text-sm shadow-md transition-all"
                style={{ background: 'oklch(0.68 0.18 40)' }}
              >
                开始探索 ✨
              </button>
              <button
                onClick={() => navigate('/stats')}
                className="bounce-btn px-5 py-2.5 rounded-2xl font-body font-bold text-sm shadow-md transition-all"
                style={{ background: 'rgba(255,255,255,0.7)', color: 'oklch(0.68 0.18 40)', border: '2px solid oklch(0.68 0.18 40)' }}
              >
                📊 学习统计
              </button>
              <div className="flex items-center gap-1 text-xs text-amber-600 font-body">
                <Clock className="w-3.5 h-3.5" />
                <span>每次10-15分钟</span>
              </div>
            </div>
          </div>

          {/* 底部标签 */}
          <div className="relative z-10 px-6 pb-4 flex gap-2 flex-wrap">
            {['认知', '数字', '语言', '自然', '音乐'].map((tag, i) => (
              <span
                key={i}
                className="text-xs font-body px-2 py-0.5 rounded-full"
                style={{
                  background: 'rgba(255,255,255,0.7)',
                  color: 'oklch(0.5 0.06 45)',
                  backdropFilter: 'blur(4px)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 每日推荐 */}
      <section className="container py-4">
        <DailyRecommendation
          learningProgress={learningProgress}
          onStartLesson={(lessonId) => {
            const lessonMap: Record<string, string> = {
              'colors-basic': '/colors-shapes',
              'shapes-basic': '/colors-shapes',
              'chinese-chars': '/colors-shapes',
              'alphabet-abc': '/colors-shapes',
              'numbers-count': '/numbers',
              'counting-game': '/numbers',
              'number-quiz': '/numbers',
              'songs-twinkle': '/words-songs',
              'songs-wheels': '/words-songs',
              'vocabulary-body': '/words-songs',
              'animals-sounds': '/nature',
              'foods-taste': '/nature',
              'vehicles-transport': '/nature',
              'rhythm-clap': '/music',
              'dance-moves': '/music',
              'finger-play': '/music',
            };
            const path = lessonMap[lessonId] || '/';
            navigate(path);
          }}
        />
      </section>

      {/* 成就徽章 */}
      <section className="container py-4">
        <AchievementBadge achievements={achievementProgress} stats={stats} />
      </section>

      {/* 学习统计提示 */}
      {progress.totalStars > 0 && (
        <section className="container py-3">
          <div
            className="rounded-2xl p-4 border flex items-center justify-between"
            style={{ background: 'oklch(0.95 0.02 40 / 0.3)', borderColor: 'oklch(0.68 0.18 40 / 0.2)' }}
          >
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5" style={{ color: 'oklch(0.68 0.18 40)' }} />
              <div>
                <p className="font-body font-bold text-sm" style={{ color: 'oklch(0.35 0.06 55)' }}>
                  宝宝学习进度更新了！
                </p>
                <p className="font-body text-xs text-gray-500">点击查看详细的学习统计和成就</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/stats')}
              className="bounce-btn px-3 py-1.5 rounded-lg font-body font-bold text-white text-xs"
              style={{ background: 'oklch(0.68 0.18 40)' }}
            >
              查看
            </button>
          </div>
        </section>
      )}

      {/* 模块卡片区 */}
      <section className="container py-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl" style={{ color: 'oklch(0.35 0.06 55)' }}>
            探索课程 <span className="text-base font-body font-normal text-gray-400">Explore</span>
          </h2>
          <div className="flex items-center gap-1 text-xs text-gray-400 font-body">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span>5个主题</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod, index) => {
            const modProgress = progress.modules[mod.id];
            const stars = modProgress?.stars || 0;

            return (
              <button
                key={mod.id}
                onClick={() => navigate(mod.route)}
                className="module-card text-left rounded-3xl overflow-hidden shadow-sm border"
                style={{
                  background: mod.bg_color,
                  borderColor: `${mod.color}30`,
                  animationDelay: `${index * 0.08}s`,
                }}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{mod.emoji}</span>
                        <span
                          className="text-xs font-body font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ background: mod.color }}
                        >
                          {mod.age}
                        </span>
                        {stars > 0 && (
                          <span className="text-xs text-yellow-500">{'⭐'.repeat(Math.min(stars, 3))}</span>
                        )}
                      </div>
                      <h3
                        className="font-display font-bold text-lg leading-tight"
                        style={{ color: 'oklch(0.28 0.03 55)' }}
                      >
                        {mod.zh}
                      </h3>
                      <p className="text-xs font-body font-semibold" style={{ color: mod.color }}>
                        {mod.en}
                      </p>
                    </div>
                    <div className="text-4xl">{mod.mascot}</div>
                  </div>

                  <p className="text-sm font-body text-gray-500 mb-3 leading-relaxed">
                    {mod.description_zh}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: mod.lessons }).map((_, i) => (
                        <div
                          key={i}
                          className="w-2 h-2 rounded-full"
                          style={{ background: `${mod.color}60` }}
                        />
                      ))}
                      <span className="text-xs text-gray-400 font-body ml-1">{mod.lessons}个活动</span>
                    </div>
                    <span
                      className="text-xs font-body font-bold px-3 py-1 rounded-full text-white"
                      style={{ background: mod.color }}
                    >
                      {modProgress?.visited ? '继续 →' : '开始 →'}
                    </span>
                  </div>
                </div>

                {/* 吉祥物图片 */}
                <div
                  className="h-32 overflow-hidden"
                  style={{ background: `linear-gradient(to bottom, ${mod.bg_color}, ${mod.color}20)` }}
                >
                  <img
                    src={mod.image_url}
                    alt={mod.mascot_name}
                    className="w-full h-full object-contain object-center scale-110"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 使用说明区 */}
      <section className="container py-4">
        <div
          className="rounded-3xl p-6"
          style={{
            background: 'linear-gradient(135deg, oklch(0.97 0.02 85), oklch(0.95 0.03 90))',
            border: '1px solid oklch(0.90 0.02 85)',
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-orange-400" />
            <h2 className="font-display font-bold text-lg" style={{ color: 'oklch(0.35 0.06 55)' }}>
              如何使用 · How to Use
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                step: '01',
                icon: '👨‍👩‍👧',
                title: '家长引导',
                desc: '每个活动都有家长引导卡片，告诉您如何和宝宝互动',
                en: 'Parent-guided activities',
              },
              {
                step: '02',
                icon: '👆',
                title: '宝宝参与',
                desc: '宝宝点击屏幕参与互动，即时获得视觉和动效反馈',
                en: 'Baby taps and interacts',
              },
              {
                step: '03',
                icon: '🎉',
                title: '一起庆祝',
                desc: '完成活动后一起庆祝，给宝宝鼓励和拥抱',
                en: 'Celebrate together!',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-3">
                <div
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-number font-bold text-sm text-white"
                  style={{ background: 'oklch(0.68 0.18 40)' }}
                >
                  {item.step}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-lg">{item.icon}</span>
                    <h3 className="font-body font-bold text-sm" style={{ color: 'oklch(0.35 0.06 55)' }}>
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs font-body text-gray-500 leading-relaxed">{item.desc}</p>
                  <p className="text-xs font-body text-orange-300 mt-0.5">{item.en}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 每日早教贴士 */}
      <section className="container pb-6">
        <div
          className="rounded-3xl p-5 flex items-center gap-4"
          style={{ background: 'white', border: '1px solid oklch(0.92 0.02 85)' }}
        >
          <div className="text-4xl float-anim">💡</div>
          <div>
            <h3 className="font-body font-bold text-sm mb-1" style={{ color: 'oklch(0.35 0.06 55)' }}>
              今日早教小贴士
            </h3>
            <p className="text-xs font-body text-gray-500 leading-relaxed">
              3岁是语言爆发期，每天和宝宝多说话、多读绘本，效果比任何早教课都好。
              这个应用是辅助工具，最好的早教就是您和宝宝在一起的时光！
            </p>
          </div>
        </div>
      </section>

      {/* 底部 */}
      <footer className="container pb-8 text-center">
        <p className="text-xs font-body text-gray-300">
          小小探索家 · Little Explorer · 为3岁宝宝精心设计 💕
        </p>
      </footer>
    </div>
  );
}
