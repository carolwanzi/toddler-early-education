// ============================================================
// Numbers 数字世界模块
// 涵盖: 数字认知(1-10) / 数数游戏 / 数字配对
// 设计风格: 向日葵黄主题，活泼有趣
// ============================================================
import { useState, useCallback } from 'react';
import { NavBar } from '@/components/NavBar';
import { ParentGuide } from '@/components/ParentGuide';
import { StarCelebration, useStarCelebration } from '@/components/StarCelebration';
import { numbers } from '@/lib/content';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';

type Tab = 'learn' | 'count' | 'quiz';

const TABS: { id: Tab; zh: string; en: string; emoji: string }[] = [
  { id: 'learn', zh: '认数字', en: 'Learn', emoji: '🔢' },
  { id: 'count', zh: '数一数', en: 'Count', emoji: '✨' },
  { id: 'quiz', zh: '小测验', en: 'Quiz', emoji: '🎯' },
];

const COUNTING_ITEMS = ['🍎', '🌟', '🐱', '🦋', '🌸', '🎈', '🍭', '🐣', '🌈', '🎵'];

function generateQuiz() {
  const correct = Math.floor(Math.random() * 10) + 1;
  const options = new Set([correct]);
  while (options.size < 4) {
    options.add(Math.floor(Math.random() * 10) + 1);
  }
  return {
    correct,
    options: Array.from(options).sort(() => Math.random() - 0.5),
  };
}

export default function Numbers() {
  const [activeTab, setActiveTab] = useState<Tab>('learn');
  const [numIndex, setNumIndex] = useState(0);
  const [countTarget, setCountTarget] = useState(3);
  const [countClicked, setCountClicked] = useState<number[]>([]);
  const [quiz, setQuiz] = useState(generateQuiz);
  const [quizResult, setQuizResult] = useState<'correct' | 'wrong' | null>(null);
  const { celebrating, celebrate, onComplete } = useStarCelebration();

  const currentNum = numbers[numIndex];

  const handleCountClick = useCallback((i: number) => {
    if (countClicked.includes(i)) return;
    const newClicked = [...countClicked, i];
    setCountClicked(newClicked);
    if (newClicked.length === countTarget) {
      celebrate();
      setTimeout(() => {
        setCountTarget(Math.floor(Math.random() * 8) + 2);
        setCountClicked([]);
      }, 1500);
    }
  }, [countClicked, countTarget, celebrate]);

  const handleQuizAnswer = useCallback((answer: number) => {
    if (quizResult) return;
    if (answer === quiz.correct) {
      setQuizResult('correct');
      celebrate();
      setTimeout(() => {
        setQuiz(generateQuiz());
        setQuizResult(null);
      }, 2000);
    } else {
      setQuizResult('wrong');
      setTimeout(() => setQuizResult(null), 1000);
    }
  }, [quiz, quizResult, celebrate]);

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <NavBar
        title="数字世界"
        subtitle="Numbers & Counting"
        showBack
        mascot="🐥"
        color="#D4A017"
      />
      <StarCelebration active={celebrating} onComplete={onComplete} />

      <div className="container py-4">
        {/* Tab切换 */}
        <div className="flex gap-2 mb-5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex flex-col items-center gap-0.5 px-3 py-2.5 rounded-2xl font-body font-bold text-sm transition-all bounce-btn"
              style={{
                background: activeTab === tab.id ? '#FFD93D' : 'white',
                color: activeTab === tab.id ? '#7A5800' : '#D4A017',
                border: `2px solid ${activeTab === tab.id ? '#FFD93D' : '#FFD93D40'}`,
                boxShadow: activeTab === tab.id ? '0 4px 12px #FFD93D60' : 'none',
              }}
            >
              <span className="text-lg">{tab.emoji}</span>
              <span>{tab.zh}</span>
            </button>
          ))}
        </div>

        {/* 认数字 */}
        {activeTab === 'learn' && (
          <div className="page-enter">
            <ParentGuide
              title="🔢 家长引导 · 认识数字"
              steps={[
                `指着数字说："这是数字 ${currentNum.id}！${currentNum.en}！"`,
                `中文读法："${currentNum.zh}"，用手指比划数量`,
                `数一数星星："我们来数数，1、2、3..."`,
                '让宝宝用手指点着数，培养一一对应的概念',
              ]}
              tip="数数时要慢慢来，每数一个就点一个，让宝宝感受数量"
            />

            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl" style={{ color: '#D4A017' }}>
                认识数字 ({numIndex + 1}/10)
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setNumIndex(Math.max(0, numIndex - 1))}
                  disabled={numIndex === 0}
                  className="bounce-btn p-2 rounded-xl border-2 disabled:opacity-30"
                  style={{ borderColor: '#FFD93D40' }}
                >
                  <ChevronLeft className="w-5 h-5 text-yellow-500" />
                </button>
                <button
                  onClick={() => setNumIndex(Math.min(9, numIndex + 1))}
                  disabled={numIndex === 9}
                  className="bounce-btn p-2 rounded-xl border-2 disabled:opacity-30"
                  style={{ borderColor: '#FFD93D40' }}
                >
                  <ChevronRight className="w-5 h-5 text-yellow-500" />
                </button>
              </div>
            </div>

            {/* 数字大卡片 */}
            <div
              className="rounded-3xl p-8 text-center mb-4 shadow-sm border"
              style={{ background: '#FFFBEB', borderColor: '#FFD93D30' }}
            >
              {/* 大数字 */}
              <div
                className="font-number font-bold mb-2"
                style={{ fontSize: '8rem', lineHeight: 1, color: '#D4A017' }}
              >
                {currentNum.id}
              </div>
              <div className="font-display font-bold text-4xl text-amber-700 mb-1">
                {currentNum.zh}
              </div>
              <div className="font-body font-bold text-2xl text-amber-400 mb-4">
                {currentNum.en}
              </div>

              {/* 星星数量展示 */}
              <div className="flex flex-wrap justify-center gap-2 max-w-xs mx-auto">
                {currentNum.items.map((item, i) => (
                  <span
                    key={i}
                    className="text-3xl"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="text-sm text-amber-500 font-body mt-3">
                一共 {currentNum.id} 个星星 · {currentNum.id} stars
              </p>
            </div>

            {/* 数字选择器 */}
            <div className="grid grid-cols-5 gap-2">
              {numbers.map((n, i) => (
                <button
                  key={n.id}
                  onClick={() => setNumIndex(i)}
                  className="bounce-btn aspect-square rounded-2xl font-number font-bold text-2xl transition-all"
                  style={{
                    background: i === numIndex ? '#FFD93D' : '#FFFBEB',
                    color: i === numIndex ? '#7A5800' : '#D4A017',
                    border: `2px solid ${i === numIndex ? '#FFD93D' : '#FFD93D30'}`,
                    boxShadow: i === numIndex ? '0 4px 12px #FFD93D60' : 'none',
                  }}
                >
                  {n.id}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 数一数 */}
        {activeTab === 'count' && (
          <div className="page-enter">
            <ParentGuide
              title="✨ 家长引导 · 数一数"
              steps={[
                `告诉宝宝："我们要点 ${countTarget} 个 ${COUNTING_ITEMS[countTarget % COUNTING_ITEMS.length]}！"`,
                '引导宝宝用手指一个一个点击',
                '一边点一边数："一、二、三..."',
                `点够 ${countTarget} 个就完成了！`,
              ]}
              tip="如果宝宝数错了，温柔地重新开始，不要批评"
            />

            <div className="text-center mb-6">
              <h2 className="font-display font-bold text-2xl mb-2" style={{ color: '#D4A017' }}>
                点 {countTarget} 个 {COUNTING_ITEMS[countTarget % COUNTING_ITEMS.length]}
              </h2>
              <p className="font-body text-amber-500">
                已点: {countClicked.length} / {countTarget}
              </p>
              {/* 进度条 */}
              <div className="w-full h-3 rounded-full mt-2 overflow-hidden" style={{ background: '#FFD93D30' }}>
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${(countClicked.length / countTarget) * 100}%`,
                    background: 'linear-gradient(90deg, #FFD93D, #FF9A3C)',
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mb-4">
              {Array.from({ length: countTarget + 3 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleCountClick(i)}
                  disabled={countClicked.includes(i) || countClicked.length >= countTarget}
                  className={`bounce-btn aspect-square rounded-2xl text-3xl flex items-center justify-center transition-all border-2 ${
                    countClicked.includes(i) ? 'celebrate' : ''
                  }`}
                  style={{
                    background: countClicked.includes(i) ? '#FFD93D' : 'white',
                    borderColor: countClicked.includes(i) ? '#FFD93D' : '#FFD93D30',
                    opacity: !countClicked.includes(i) && countClicked.length >= countTarget ? 0.4 : 1,
                  }}
                >
                  {countClicked.includes(i)
                    ? COUNTING_ITEMS[countTarget % COUNTING_ITEMS.length]
                    : '○'}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setCountTarget(Math.floor(Math.random() * 8) + 2);
                setCountClicked([]);
              }}
              className="bounce-btn w-full py-3 rounded-2xl font-body font-bold flex items-center justify-center gap-2"
              style={{ background: '#FFD93D20', color: '#D4A017', border: '2px solid #FFD93D40' }}
            >
              <Shuffle className="w-4 h-4" />
              换一个数字
            </button>
          </div>
        )}

        {/* 小测验 */}
        {activeTab === 'quiz' && (
          <div className="page-enter">
            <ParentGuide
              title="🎯 家长引导 · 数字测验"
              steps={[
                '数一数屏幕上有几个星星',
                '问宝宝："你看到几个星星？"',
                '引导宝宝选择正确的数字',
                '答对了一起鼓掌庆祝！',
              ]}
              tip="测验是为了巩固学习，答错了也要鼓励宝宝，重新数一遍"
            />

            <h2 className="font-display font-bold text-xl mb-4 text-center" style={{ color: '#D4A017' }}>
              数一数，有几个？
            </h2>

            {/* 星星展示区 */}
            <div
              className="rounded-3xl p-6 mb-6 text-center border"
              style={{ background: '#FFFBEB', borderColor: '#FFD93D30' }}
            >
              <div className="flex flex-wrap justify-center gap-3 max-w-xs mx-auto">
                {Array.from({ length: quiz.correct }).map((_, i) => (
                  <span key={i} className="text-4xl float-anim" style={{ animationDelay: `${i * 0.2}s` }}>
                    ⭐
                  </span>
                ))}
              </div>
            </div>

            {/* 选项 */}
            <div className="grid grid-cols-2 gap-3">
              {quiz.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleQuizAnswer(opt)}
                  className={`bounce-btn py-6 rounded-3xl font-number font-bold text-5xl transition-all border-2 ${
                    quizResult === 'correct' && opt === quiz.correct ? 'celebrate' : ''
                  } ${
                    quizResult === 'wrong' && opt !== quiz.correct ? 'wobble' : ''
                  }`}
                  style={{
                    background:
                      quizResult === 'correct' && opt === quiz.correct
                        ? '#FFD93D'
                        : quizResult === 'wrong' && opt !== quiz.correct
                        ? '#FFE0E0'
                        : 'white',
                    borderColor:
                      quizResult === 'correct' && opt === quiz.correct
                        ? '#FFD93D'
                        : '#FFD93D30',
                    color:
                      quizResult === 'correct' && opt === quiz.correct
                        ? '#7A5800'
                        : '#D4A017',
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>

            {quizResult === 'correct' && (
              <div className="text-center mt-4 page-enter">
                <p className="font-display font-bold text-2xl" style={{ color: '#D4A017' }}>
                  🎉 太棒了！答对了！
                </p>
                <p className="font-body text-amber-500">Great job! You got it right!</p>
              </div>
            )}
            {quizResult === 'wrong' && (
              <div className="text-center mt-4">
                <p className="font-body text-gray-500">再数一数，加油！Try again!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
