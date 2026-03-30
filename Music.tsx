// ============================================================
// Music 音乐律动模块
// 涵盖: 节奏游戏 / 律动互动 / 乐器认知 / 手指操
// 设计风格: 珊瑚橙主题，活力动感
// ============================================================
import { useState, useCallback, useEffect, useRef } from 'react';
import { NavBar } from '@/components/NavBar';
import { ParentGuide } from '@/components/ParentGuide';
import { StarCelebration, useStarCelebration } from '@/components/StarCelebration';
import {
  playDrumBeat,
  playClap,
  playTone,
  playSuccessSound,
  resumeAudioContext,
} from '@/lib/audioSynthesizer';

type Tab = 'rhythm' | 'dance' | 'instruments' | 'fingers';

const TABS: { id: Tab; zh: string; en: string; emoji: string }[] = [
  { id: 'rhythm', zh: '节奏', en: 'Rhythm', emoji: '🥁' },
  { id: 'dance', zh: '律动', en: 'Dance', emoji: '💃' },
  { id: 'instruments', zh: '乐器', en: 'Instruments', emoji: '🎸' },
  { id: 'fingers', zh: '手指操', en: 'Finger Play', emoji: '🖐️' },
];

const INSTRUMENTS = [
  { id: 'drum', zh: '鼓', en: 'Drum', emoji: '🥁', sound: '咚咚咚', color: '#FF6B6B' },
  { id: 'piano', zh: '钢琴', en: 'Piano', emoji: '🎹', sound: '叮叮叮', color: '#6BCFFF' },
  { id: 'guitar', zh: '吉他', en: 'Guitar', emoji: '🎸', sound: '铮铮铮', color: '#6BCB77' },
  { id: 'violin', zh: '小提琴', en: 'Violin', emoji: '🎻', sound: '嗡嗡嗡', color: '#C77DFF' },
  { id: 'trumpet', zh: '小号', en: 'Trumpet', emoji: '🎺', sound: '嘀嘀嘀', color: '#FFD93D' },
  { id: 'flute', zh: '笛子', en: 'Flute', emoji: '🪈', sound: '呜呜呜', color: '#FF9A3C' },
];

const DANCE_MOVES = [
  { id: 'clap', zh: '拍手', en: 'Clap', emoji: '👏', desc: '双手合拢，用力拍！' },
  { id: 'stomp', zh: '跺脚', en: 'Stomp', emoji: '🦶', desc: '抬起脚，用力跺！' },
  { id: 'spin', zh: '转圈', en: 'Spin', emoji: '🌀', desc: '张开双臂，转一圈！' },
  { id: 'jump', zh: '跳跳', en: 'Jump', emoji: '🐸', desc: '双脚并拢，向上跳！' },
  { id: 'wave', zh: '挥手', en: 'Wave', emoji: '👋', desc: '举起手，左右挥！' },
  { id: 'shake', zh: '摇摆', en: 'Shake', emoji: '🌊', desc: '身体左右摇摆！' },
];

const FINGER_PLAYS = [
  {
    id: 'five_fingers',
    zh: '五根手指',
    en: 'Five Fingers',
    emoji: '🖐️',
    steps: [
      { zh: '大拇指是爸爸', en: 'Thumb is Daddy', action: '竖起大拇指' },
      { zh: '食指是妈妈', en: 'Index is Mommy', action: '伸出食指' },
      { zh: '中指是哥哥', en: 'Middle is Brother', action: '伸出中指' },
      { zh: '无名指是姐姐', en: 'Ring is Sister', action: '伸出无名指' },
      { zh: '小拇指是宝宝', en: 'Pinky is Baby', action: '伸出小拇指' },
      { zh: '一家人在一起！', en: 'Family together!', action: '五指握拳' },
    ],
  },
  {
    id: 'caterpillar',
    zh: '毛毛虫',
    en: 'Caterpillar',
    emoji: '🐛',
    steps: [
      { zh: '一只毛毛虫', en: 'One little caterpillar', action: '伸出食指弯曲' },
      { zh: '爬呀爬呀爬', en: 'Crawling, crawling', action: '食指在手臂上爬行' },
      { zh: '变成蝴蝶了', en: 'Becomes a butterfly', action: '双手交叉，手指展开' },
      { zh: '飞呀飞呀飞！', en: 'Flying, flying!', action: '双手像翅膀一样飞' },
    ],
  },
];

// 节奏序列
const RHYTHM_PATTERNS = [
  { name: '简单节奏', pattern: ['👏', '👏', '⏸️', '👏'], bpm: 60 },
  { name: '跺脚节奏', pattern: ['🦶', '⏸️', '🦶', '🦶'], bpm: 60 },
  { name: '快乐节奏', pattern: ['👏', '🦶', '👏', '🦶'], bpm: 80 },
  { name: '欢快节奏', pattern: ['👏', '👏', '🦶', '👏', '👏', '🦶'], bpm: 90 },
];

export default function Music() {
  const [activeTab, setActiveTab] = useState<Tab>('rhythm');
  const [rhythmIndex, setRhythmIndex] = useState(0);
  const [isRhythmPlaying, setIsRhythmPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState(-1);
  const [tapCount, setTapCount] = useState(0);
  const [activeDance, setActiveDance] = useState<string | null>(null);
  const [activeInstrument, setActiveInstrument] = useState<string | null>(null);
  const [fingerPlay, setFingerPlay] = useState(0);
  const [fingerStep, setFingerStep] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { celebrating, celebrate, onComplete } = useStarCelebration();

  const currentRhythm = RHYTHM_PATTERNS[rhythmIndex];

  // 节奏播放
  useEffect(() => {
    if (isRhythmPlaying) {
      resumeAudioContext();
      let beat = 0;
      const interval = 60000 / currentRhythm.bpm / 1;
      intervalRef.current = setInterval(() => {
        const beatIndex = beat % currentRhythm.pattern.length;
        setCurrentBeat(beatIndex);
        
        // 播放对应的音效
        const sound = currentRhythm.pattern[beatIndex];
        if (sound === '👏') {
          playClap(0.35);
        } else if (sound === '🦶') {
          playDrumBeat(0.4);
        }
        
        beat++;
      }, interval);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setCurrentBeat(-1);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRhythmPlaying, currentRhythm]);

  const handleTap = useCallback(() => {
    setTapCount(prev => {
      const next = prev + 1;
      if (next >= 8) {
        celebrate();
        return 0;
      }
      return next;
    });
  }, [celebrate]);

  const handleDanceClick = useCallback((id: string) => {
    resumeAudioContext();
    setActiveDance(id);
    celebrate();
    setTimeout(() => setActiveDance(null), 1500);
  }, [celebrate]);

  const handleInstrumentClick = useCallback((id: string) => {
    resumeAudioContext();
    setActiveInstrument(id);
    setTimeout(() => setActiveInstrument(null), 800);
  }, []);

  const currentFingerPlay = FINGER_PLAYS[fingerPlay];
  const currentStep = currentFingerPlay.steps[fingerStep];

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <NavBar
        title="音乐律动"
        subtitle="Music & Rhythm"
        showBack
        mascot="🐱"
        color="#D4580A"
      />
      <StarCelebration active={celebrating} onComplete={onComplete} />

      <div className="container py-4">
        {/* Tab切换 */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setIsRhythmPlaying(false); }}
              className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-2xl font-body font-bold text-sm transition-all bounce-btn"
              style={{
                background: activeTab === tab.id ? '#FF9A3C' : 'white',
                color: activeTab === tab.id ? 'white' : '#D4580A',
                border: `2px solid ${activeTab === tab.id ? '#FF9A3C' : '#FF9A3C40'}`,
                boxShadow: activeTab === tab.id ? '0 4px 12px #FF9A3C50' : 'none',
              }}
            >
              <span>{tab.emoji}</span>
              <span>{tab.zh}</span>
            </button>
          ))}
        </div>

        {/* 节奏游戏 */}
        {activeTab === 'rhythm' && (
          <div className="page-enter">
            <ParentGuide
              title="🥁 家长引导 · 节奏感培养"
              steps={[
                '点击播放，跟着节奏一起拍手或跺脚',
                '高亮的格子就是要做动作的时刻',
                '引导宝宝跟着节奏拍手：👏=拍手，🦶=跺脚',
                '也可以用"哒哒哒"来模仿节奏',
              ]}
              tip="节奏感是音乐启蒙的基础，每天练习5分钟效果很好"
            />

            {/* 节奏选择 */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {RHYTHM_PATTERNS.map((r, i) => (
                <button
                  key={i}
                  onClick={() => { setRhythmIndex(i); setIsRhythmPlaying(false); }}
                  className="shrink-0 px-3 py-2 rounded-xl font-body text-sm font-bold transition-all bounce-btn"
                  style={{
                    background: i === rhythmIndex ? '#FF9A3C' : '#FFF7ED',
                    color: i === rhythmIndex ? 'white' : '#D4580A',
                    border: `2px solid ${i === rhythmIndex ? '#FF9A3C' : '#FF9A3C30'}`,
                  }}
                >
                  {r.name}
                </button>
              ))}
            </div>

            {/* 节奏可视化 */}
            <div
              className="rounded-3xl p-6 mb-4 border"
              style={{ background: '#FFF7ED', borderColor: '#FF9A3C30' }}
            >
              <div className="flex justify-center gap-3 mb-6">
                {currentRhythm.pattern.map((beat, i) => (
                  <div
                    key={i}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl transition-all duration-100"
                    style={{
                      background: currentBeat === i ? '#FF9A3C' : '#FFE8D0',
                      transform: currentBeat === i ? 'scale(1.2)' : 'scale(1)',
                      boxShadow: currentBeat === i ? '0 8px 20px #FF9A3C60' : 'none',
                    }}
                  >
                    {beat}
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setIsRhythmPlaying(!isRhythmPlaying)}
                  className="bounce-btn px-8 py-3 rounded-2xl font-body font-bold text-white"
                  style={{ background: isRhythmPlaying ? '#FF6B6B' : '#FF9A3C' }}
                >
                  {isRhythmPlaying ? '⏹ 停止' : '▶ 开始节奏'}
                </button>
              </div>
            </div>

            {/* 跟拍区域 */}
            <div
              className="rounded-3xl p-6 text-center border"
              style={{ background: '#FFF7ED', borderColor: '#FF9A3C30' }}
            >
              <p className="font-body font-bold text-orange-600 mb-3">
                跟着节奏点击！Tap along! ({tapCount}/8)
              </p>
              <button
                onClick={handleTap}
                className="bounce-btn w-32 h-32 rounded-full text-5xl shadow-lg mx-auto flex items-center justify-center pulse-glow"
                style={{ background: '#FF9A3C', color: 'white' }}
              >
                👏
              </button>
              <div className="flex justify-center gap-1.5 mt-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full transition-all"
                    style={{ background: i < tapCount ? '#FF9A3C' : '#FFE8D0' }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 律动互动 */}
        {activeTab === 'dance' && (
          <div className="page-enter">
            <ParentGuide
              title="💃 家长引导 · 律动游戏"
              steps={[
                '家长先做动作示范，让宝宝跟着做',
                '点击动作卡片，大声说出动作名称',
                '可以配合音乐一起做，更有趣！',
                '鼓励宝宝自己创造动作',
              ]}
              tip="律动游戏能帮助宝宝发展协调能力，每个动作重复3次"
            />

            <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#D4580A' }}>
              跟我一起动起来！
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {DANCE_MOVES.map((move) => (
                <button
                  key={move.id}
                  onClick={() => handleDanceClick(move.id)}
                  className={`bounce-btn rounded-3xl p-5 text-center transition-all border-2 ${
                    activeDance === move.id ? 'celebrate' : ''
                  }`}
                  style={{
                    background: activeDance === move.id ? '#FFF7ED' : 'white',
                    borderColor: activeDance === move.id ? '#FF9A3C' : '#FF9A3C20',
                    boxShadow: activeDance === move.id ? '0 8px 24px #FF9A3C30' : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <div
                    className="text-5xl mb-2 transition-transform"
                    style={{
                      transform: activeDance === move.id ? 'scale(1.3)' : 'scale(1)',
                    }}
                  >
                    {move.emoji}
                  </div>
                  <div className="font-display font-bold text-xl" style={{ color: '#7A3800' }}>
                    {move.zh}
                  </div>
                  <div className="font-body font-bold text-sm text-orange-400">{move.en}</div>
                  {activeDance === move.id && (
                    <div className="mt-2 text-xs font-body text-orange-600 font-bold">
                      {move.desc}
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* 随机动作挑战 */}
            <div
              className="mt-4 rounded-3xl p-5 text-center border"
              style={{ background: '#FFF7ED', borderColor: '#FF9A3C30' }}
            >
              <p className="font-body font-bold text-orange-600 mb-3">🎲 随机动作挑战！</p>
              <button
                onClick={() => {
                  const random = DANCE_MOVES[Math.floor(Math.random() * DANCE_MOVES.length)];
                  handleDanceClick(random.id);
                }}
                className="bounce-btn px-6 py-3 rounded-2xl font-body font-bold text-white"
                style={{ background: '#FF9A3C' }}
              >
                随机一个动作！
              </button>
            </div>
          </div>
        )}

        {/* 乐器认知 */}
        {activeTab === 'instruments' && (
          <div className="page-enter">
            <ParentGuide
              title="🎸 家长引导 · 认识乐器"
              steps={[
                '指着乐器说名字，模仿演奏的动作',
                '说说乐器的声音："鼓的声音是咚咚咚"',
                '问宝宝："你想学哪种乐器？"',
                '让宝宝点击乐器，听听它的声音描述',
              ]}
              tip="音乐启蒙越早越好，可以让宝宝接触各种乐器的声音"
            />

            <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#D4580A' }}>
              认识乐器，演奏起来！
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {INSTRUMENTS.map((inst) => (
                <button
                  key={inst.id}
                  onClick={() => handleInstrumentClick(inst.id)}
                  className={`bounce-btn rounded-3xl p-5 text-center transition-all border-2 ${
                    activeInstrument === inst.id ? 'celebrate' : ''
                  }`}
                  style={{
                    background: activeInstrument === inst.id ? `${inst.color}20` : 'white',
                    borderColor: activeInstrument === inst.id ? inst.color : `${inst.color}30`,
                    boxShadow: activeInstrument === inst.id ? `0 8px 24px ${inst.color}40` : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <div
                    className="text-6xl mb-2 transition-transform"
                    style={{
                      transform: activeInstrument === inst.id ? 'scale(1.2) rotate(10deg)' : 'scale(1)',
                    }}
                  >
                    {inst.emoji}
                  </div>
                  <div className="font-display font-bold text-xl" style={{ color: '#333' }}>
                    {inst.zh}
                  </div>
                  <div className="font-body font-bold text-sm" style={{ color: inst.color }}>
                    {inst.en}
                  </div>
                  {activeInstrument === inst.id && (
                    <div
                      className="mt-2 text-sm font-body font-bold page-enter"
                      style={{ color: inst.color }}
                    >
                      {inst.sound}！
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 手指操 */}
        {activeTab === 'fingers' && (
          <div className="page-enter">
            <ParentGuide
              title="🖐️ 家长引导 · 手指操"
              steps={[
                '家长先做动作示范，让宝宝看清楚',
                '一步一步跟着做，不要着急',
                '配合儿歌或节奏更有趣',
                '做完一遍后可以加快速度',
              ]}
              tip="手指操能锻炼精细动作，每天做5-10分钟对大脑发育很好"
            />

            {/* 手指操选择 */}
            <div className="flex gap-2 mb-4">
              {FINGER_PLAYS.map((fp, i) => (
                <button
                  key={fp.id}
                  onClick={() => { setFingerPlay(i); setFingerStep(0); }}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-body text-sm font-bold transition-all bounce-btn"
                  style={{
                    background: i === fingerPlay ? '#FF9A3C' : '#FFF7ED',
                    color: i === fingerPlay ? 'white' : '#D4580A',
                    border: `2px solid ${i === fingerPlay ? '#FF9A3C' : '#FF9A3C30'}`,
                  }}
                >
                  <span>{fp.emoji}</span>
                  <span>{fp.zh}</span>
                </button>
              ))}
            </div>

            {/* 当前步骤 */}
            <div
              className="rounded-3xl p-8 text-center mb-4 border"
              style={{ background: '#FFF7ED', borderColor: '#FF9A3C30' }}
            >
              <div className="text-6xl mb-4 float-anim">{currentFingerPlay.emoji}</div>
              <div className="font-display font-bold text-2xl mb-2" style={{ color: '#7A3800' }}>
                {currentStep.zh}
              </div>
              <div className="font-body text-lg text-orange-400 mb-3">{currentStep.en}</div>
              <div
                className="inline-block px-4 py-2 rounded-2xl font-body font-bold text-sm"
                style={{ background: '#FF9A3C20', color: '#D4580A' }}
              >
                动作：{currentStep.action}
              </div>

              {/* 步骤进度 */}
              <div className="flex justify-center gap-2 mt-4">
                {currentFingerPlay.steps.map((_, i) => (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full transition-all"
                    style={{ background: i === fingerStep ? '#FF9A3C' : '#FFE8D0' }}
                  />
                ))}
              </div>
            </div>

            {/* 导航按钮 */}
            <div className="flex gap-3">
              <button
                onClick={() => setFingerStep(Math.max(0, fingerStep - 1))}
                disabled={fingerStep === 0}
                className="flex-1 py-3 rounded-2xl font-body font-bold transition-all bounce-btn disabled:opacity-30"
                style={{ background: '#FFF7ED', color: '#D4580A', border: '2px solid #FF9A3C30' }}
              >
                ← 上一步
              </button>
              <button
                onClick={() => {
                  if (fingerStep < currentFingerPlay.steps.length - 1) {
                    setFingerStep(fingerStep + 1);
                  } else {
                    celebrate();
                    setFingerStep(0);
                  }
                }}
                className="flex-1 py-3 rounded-2xl font-body font-bold text-white transition-all bounce-btn"
                style={{ background: '#FF9A3C' }}
              >
                {fingerStep < currentFingerPlay.steps.length - 1 ? '下一步 →' : '🎉 完成！'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
