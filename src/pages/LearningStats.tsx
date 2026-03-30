// ============================================================
// LearningStats 学习统计面板
// 为家长展示宝宝的学习数据、成就进度等
// 设计风格: 珊瑚橙主题，数据可视化
// ============================================================

import { useEffect, useState } from 'react';
import { NavBar } from '@/components/NavBar';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getWeeklyStats, getLast4WeeksStats, formatDuration, formatDate, getDayName, generateMockData } from '@/lib/learningStats';
import type { WeeklyStats } from '@/lib/learningStats';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { useLocation } from 'wouter';

const COLORS = ['#FF9A3C', '#6BCFFF', '#6BCB77', '#C77DFF', '#FFD93D', '#FF6B6B', '#FF9A3C', '#6BCFFF'];

export default function LearningStats() {
  const [weeklyStats, setWeeklyStats] = useState<WeeklyStats | null>(null);
  const [last4Weeks, setLast4Weeks] = useState<WeeklyStats[]>([]);
  const [, setLocation] = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // 初始化数据
    const stored = localStorage.getItem('baby_learning_sessions');
    if (!stored) {
      generateMockData();
    }

    const stats = getWeeklyStats();
    setWeeklyStats(stats);

    const weeks = getLast4WeeksStats();
    setLast4Weeks(weeks);
  }, []);

  if (!weeklyStats) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'oklch(0.985 0.008 85)' }}>
        <div className="text-center">
          <div className="text-4xl mb-2">📊</div>
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  // 准备图表数据
  const dailyChartData = weeklyStats.days.map((day) => ({
    date: formatDate(day.date),
    dayName: getDayName(day.date),
    characters: day.charactersLearned,
    duration: Math.round(day.totalDuration / 60), // 转换为分钟
    sessions: day.sessionsCount,
  }));

  const monthlyChartData = last4Weeks.map((week, idx) => ({
    week: `第${idx + 1}周`,
    characters: week.totalCharacters,
    duration: Math.round(week.totalDuration / 60),
  }));

  // 模块分布数据
  const moduleStats = new Map<string, number>();
  weeklyStats.days.forEach((day) => {
    day.modules.forEach((mod) => {
      moduleStats.set(mod, (moduleStats.get(mod) || 0) + 1);
    });
  });

  const moduleData = Array.from(moduleStats.entries()).map(([name, value]) => ({
    name: {
      colors: '颜色',
      shapes: '形状',
      characters: '汉字',
      alphabet: '字母',
      numbers: '数字',
      words: '语言',
      nature: '自然',
      music: '音乐',
    }[name] || name,
    value,
  }));

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <NavBar
        title="学习统计"
        subtitle="Learning Statistics"
        showBack
        mascot="📊"
        color="#FF9A3C"
      />

      <div className="container py-6">
        {/* 本周概览 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* 总学习时长 */}
          <div
            className="rounded-2xl p-5 text-center shadow-sm border"
            style={{ background: 'white', borderColor: '#FF9A3C30' }}
          >
            <div className="text-3xl mb-2">⏱️</div>
            <div className="font-display font-bold text-2xl" style={{ color: '#FF9A3C' }}>
              {formatDuration(weeklyStats.totalDuration)}
            </div>
            <div className="font-body text-sm text-gray-500 mt-1">本周总学习时长</div>
          </div>

          {/* 学过的汉字 */}
          <div
            className="rounded-2xl p-5 text-center shadow-sm border"
            style={{ background: 'white', borderColor: '#6BCFFF30' }}
          >
            <div className="text-3xl mb-2">🔤</div>
            <div className="font-display font-bold text-2xl" style={{ color: '#6BCFFF' }}>
              {weeklyStats.totalCharacters}
            </div>
            <div className="font-body text-sm text-gray-500 mt-1">本周学过的汉字</div>
          </div>

          {/* 平均每天学习时长 */}
          <div
            className="rounded-2xl p-5 text-center shadow-sm border"
            style={{ background: 'white', borderColor: '#6BCB7730' }}
          >
            <div className="text-3xl mb-2">📅</div>
            <div className="font-display font-bold text-2xl" style={{ color: '#6BCB77' }}>
              {formatDuration(weeklyStats.averageDailyDuration)}
            </div>
            <div className="font-body text-sm text-gray-500 mt-1">平均每天学习时长</div>
          </div>

          {/* 最活跃日期 */}
          <div
            className="rounded-2xl p-5 text-center shadow-sm border"
            style={{ background: 'white', borderColor: '#C77DFF30' }}
          >
            <div className="text-3xl mb-2">🔥</div>
            <div className="font-display font-bold text-lg" style={{ color: '#C77DFF' }}>
              {getDayName(weeklyStats.mostActiveDay)}
            </div>
            <div className="font-body text-sm text-gray-500 mt-1">最活跃的学习日</div>
          </div>
        </div>

        {/* 图表区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* 每日汉字学习数 */}
          <div
            className="rounded-2xl p-5 shadow-sm border"
            style={{ background: 'white', borderColor: '#FF9A3C30' }}
          >
            <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#FF9A3C' }}>
              📚 每日汉字学习数
            </h3>
            <ResponsiveContainer width="100%" height={isMobile ? 250 : 300}>
              <BarChart data={dailyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="dayName" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '2px solid #FF9A3C',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="characters" fill="#FF9A3C" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 每日学习时长 */}
          <div
            className="rounded-2xl p-5 shadow-sm border"
            style={{ background: 'white', borderColor: '#6BCFFF30' }}
          >
            <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#6BCFFF' }}>
              ⏱️ 每日学习时长（分钟）
            </h3>
            <ResponsiveContainer width="100%" height={isMobile ? 250 : 300}>
              <LineChart data={dailyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="dayName" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '2px solid #6BCFFF',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="duration"
                  stroke="#6BCFFF"
                  strokeWidth={3}
                  dot={{ fill: '#6BCFFF', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 第二行图表 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* 最近4周趋势 */}
          <div
            className="rounded-2xl p-5 shadow-sm border"
            style={{ background: 'white', borderColor: '#6BCB7730' }}
          >
            <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#6BCB77' }}>
              📈 最近4周学习趋势
            </h3>
            <ResponsiveContainer width="100%" height={isMobile ? 250 : 300}>
              <BarChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '2px solid #6BCB77',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="characters" fill="#6BCB77" name="汉字数" radius={[8, 8, 0, 0]} />
                <Bar dataKey="duration" fill="#FFD93D" name="时长(分)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 模块分布 */}
          {moduleData.length > 0 && (
            <div
              className="rounded-2xl p-5 shadow-sm border"
              style={{ background: 'white', borderColor: '#C77DFF30' }}
            >
              <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#C77DFF' }}>
                🎯 学习模块分布
              </h3>
              <ResponsiveContainer width="100%" height={isMobile ? 250 : 300}>
                <PieChart>
                  <Pie
                    data={moduleData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}次`}
                    outerRadius={isMobile ? 70 : 100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {moduleData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* 详细数据表 */}
        <div
          className="rounded-2xl p-5 shadow-sm border mb-6"
          style={{ background: 'white', borderColor: '#FF9A3C30' }}
        >
          <h3 className="font-display font-bold text-lg mb-4" style={{ color: '#FF9A3C' }}>
            📋 本周详细数据
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '2px solid #FF9A3C30' }}>
                  <th className="text-left py-3 px-3 font-bold" style={{ color: '#FF9A3C' }}>
                    日期
                  </th>
                  <th className="text-center py-3 px-3 font-bold" style={{ color: '#FF9A3C' }}>
                    汉字数
                  </th>
                  <th className="text-center py-3 px-3 font-bold" style={{ color: '#FF9A3C' }}>
                    学习时长
                  </th>
                  <th className="text-center py-3 px-3 font-bold" style={{ color: '#FF9A3C' }}>
                    学习次数
                  </th>
                </tr>
              </thead>
              <tbody>
                {dailyChartData.map((day, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td className="py-3 px-3">
                      <div className="font-body font-bold">{day.dayName}</div>
                      <div className="text-xs text-gray-400">{day.date}</div>
                    </td>
                    <td className="text-center py-3 px-3">
                      <span className="inline-block px-3 py-1 rounded-full font-bold" style={{ background: '#FF9A3C20', color: '#FF9A3C' }}>
                        {day.characters}
                      </span>
                    </td>
                    <td className="text-center py-3 px-3">
                      <span className="font-body">{day.duration}分</span>
                    </td>
                    <td className="text-center py-3 px-3">
                      <span className="font-body">{day.sessions}次</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-3 justify-center mb-6">
          <button
            onClick={() => setLocation('/')}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-body font-bold text-white transition-all bounce-btn"
            style={{ background: '#FF9A3C' }}
          >
            <ArrowLeft className="w-5 h-5" />
            返回首页
          </button>
          <button
            onClick={() => {
              generateMockData();
              const stats = getWeeklyStats();
              setWeeklyStats(stats);
              const weeks = getLast4WeeksStats();
              setLast4Weeks(weeks);
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-body font-bold transition-all bounce-btn"
            style={{ background: '#6BCFFF20', color: '#6BCFFF', border: '2px solid #6BCFFF' }}
          >
            <RefreshCw className="w-5 h-5" />
            刷新数据
          </button>
        </div>
      </div>
    </div>
  );
}
