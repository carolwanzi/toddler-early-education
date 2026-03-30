// ============================================================
// ColorsShapes 认知启蒙模块
// 涵盖: 颜色认知 / 形状认知 / 汉字启蒙 / 字母认知
// 支持自定义汉字、灵活图片显示、真实语音发音
// 设计风格: 天空蓝主题，水彩质感
// ============================================================
import { useState, useCallback, useRef, useEffect } from 'react';
import { NavBar } from '@/components/NavBar';
import { ParentGuide } from '@/components/ParentGuide';
import { StarCelebration, useStarCelebration } from '@/components/StarCelebration';
import { colors, shapes, characters, alphabet } from '@/lib/content';
import { ChevronLeft, ChevronRight, Settings, Eye, EyeOff } from 'lucide-react';
import { CharacterManager } from '@/components/CharacterManager';
import { getMergedCharacters } from '@/lib/chineseCharacters';
import { speak } from '@/lib/textToSpeech';
import type { ChineseCharacter } from '@/lib/chineseCharacters';
import { useSwipe } from '@/hooks/useSwipe';

type Tab = 'colors' | 'shapes' | 'characters' | 'alphabet';
type View = 'main' | 'manager';

const TABS: { id: Tab; zh: string; en: string; emoji: string }[] = [
  { id: 'colors', zh: '颜色', en: 'Colors', emoji: '🎨' },
  { id: 'shapes', zh: '形状', en: 'Shapes', emoji: '🔷' },
  { id: 'characters', zh: '汉字', en: 'Chinese', emoji: '字' },
  { id: 'alphabet', zh: '字母', en: 'ABC', emoji: '🔤' },
];

// SVG形状组件
function ShapeSVG({ id, color }: { id: string; color: string }) {
  const size = 80;
  switch (id) {
    case 'circle':
      return <svg width={size} height={size} viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill={color} /></svg>;
    case 'square':
      return <svg width={size} height={size} viewBox="0 0 80 80"><rect x="8" y="8" width="64" height="64" rx="4" fill={color} /></svg>;
    case 'triangle':
      return <svg width={size} height={size} viewBox="0 0 80 80"><polygon points="40,6 74,74 6,74" fill={color} /></svg>;
    case 'rectangle':
      return <svg width={size} height={size} viewBox="0 0 80 80"><rect x="4" y="18" width="72" height="44" rx="4" fill={color} /></svg>;
    case 'star':
      return <svg width={size} height={size} viewBox="0 0 80 80"><polygon points="40,5 49,30 76,30 54,48 62,75 40,58 18,75 26,48 4,30 31,30" fill={color} /></svg>;
    case 'heart':
      return <svg width={size} height={size} viewBox="0 0 80 80"><path d="M40 68 C40 68 8 48 8 26 C8 14 18 6 28 8 C34 9 38 13 40 17 C42 13 46 9 52 8 C62 6 72 14 72 26 C72 48 40 68 40 68Z" fill={color} /></svg>;
    default:
      return <div style={{ width: size, height: size, background: color, borderRadius: 8 }} />;
  }
}

export default function ColorsShapes() {
  const [activeTab, setActiveTab] = useState<Tab>('colors');
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedShape, setSelectedShape] = useState<string | null>(null);
  const [charIndex, setCharIndex] = useState(0);
  const [alphaIndex, setAlphaIndex] = useState(0);
  const [view, setView] = useState<View>('main');
  const [showCharImages, setShowCharImages] = useState(true);
  const [customCharacters, setCustomCharacters] = useState<ChineseCharacter[]>(getMergedCharacters());
  const { celebrating, celebrate, onComplete } = useStarCelebration();
  const charCardRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // 检测屏幕大小
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 滑动处理
  const { handleTouchStart, handleTouchEnd } = useSwipe({
    onSwipeUp: () => {
      if (charIndex < customCharacters.length - 1) {
        setCharIndex(charIndex + 1);
        celebrate();
      }
    },
    onSwipeDown: () => {
      if (charIndex > 0) {
        setCharIndex(charIndex - 1);
        celebrate();
      }
    },
    threshold: 30,
  });

  const handleColorClick = useCallback((id: string) => {
    setSelectedColor(id);
    celebrate();
  }, [celebrate]);

  const handleShapeClick = useCallback((id: string) => {
    setSelectedShape(id);
    celebrate();
  }, [celebrate]);

  // 刷新自定义汉字列表
  const handleCharacterManagerClose = () => {
    setCustomCharacters(getMergedCharacters());
    setView('main');
  };

  if (view === 'manager') {
    return <CharacterManager onBack={handleCharacterManagerClose} />;
  }

  const currentChar = characters[charIndex];
  const currentAlpha = alphabet[alphaIndex];
  const currentCustomChar = customCharacters[charIndex];

  const shapeColors = ['#FF6B6B', '#FFD93D', '#6BCFFF', '#6BCB77', '#C77DFF', '#FF9A3C'];

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <NavBar
        title="认知启蒙"
        subtitle="Colors & Shapes"
        showBack
        mascot="🐻"
        color="#6BCFFF"
      />
      <StarCelebration active={celebrating} onComplete={onComplete} />

      <div className="container py-4">
        {/* Tab切换 */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1 items-center">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-2xl font-body font-bold text-sm transition-all bounce-btn"
              style={{
                background: activeTab === tab.id ? '#6BCFFF' : 'white',
                color: activeTab === tab.id ? 'white' : '#6BCFFF',
                border: `2px solid ${activeTab === tab.id ? '#6BCFFF' : '#6BCFFF40'}`,
                boxShadow: activeTab === tab.id ? '0 4px 12px #6BCFFF40' : 'none',
              }}
            >
              <span>{tab.emoji}</span>
              <span>{tab.zh}</span>
              <span className="text-xs opacity-70">{tab.en}</span>
            </button>
          ))}
          
          {/* 汉字标签页的控制按钮 */}
          {activeTab === 'characters' && (
            <div className="shrink-0 ml-auto flex gap-2">
              <button
                onClick={() => setShowCharImages(!showCharImages)}
                className="p-2 rounded-lg border-2 transition-all"
                style={{
                  borderColor: '#6BCFFF',
                  color: '#6BCFFF',
                  background: showCharImages ? '#6BCFFF20' : 'white',
                }}
                title={showCharImages ? '隐藏图片' : '显示图片'}
              >
                {showCharImages ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setView('manager')}
                className="p-2 rounded-lg border-2 transition-all"
                style={{
                  borderColor: '#6BCFFF',
                  color: '#6BCFFF',
                }}
                title="自定义汉字"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* 颜色认知 */}
        {activeTab === 'colors' && (
          <div className="page-enter">
            <ParentGuide
              title="🎨 家长引导 · 颜色认知"
              steps={[
                '指着每个颜色块，用夸张的语气说："这是红色！Red！"',
                '问宝宝："宝宝，红色在哪里？" 引导宝宝用手指点',
                '说出例子："苹果是红色的，你喜欢吃苹果吗？"',
                '让宝宝找找周围有没有同样颜色的东西',
              ]}
              tip="3岁宝宝注意力约5分钟，每次认识2-3个颜色即可，不要贪多"
            />

            <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#4A9EBF' }}>
              点击颜色，一起说出来！
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => handleColorClick(color.id)}
                  className={`bounce-btn rounded-3xl p-4 flex flex-col items-center gap-2 transition-all shadow-sm border-2 ${
                    selectedColor === color.id ? 'celebrate' : ''
                  }`}
                  style={{
                    background: `${color.hex}20`,
                    borderColor: selectedColor === color.id ? color.hex : `${color.hex}40`,
                    boxShadow: selectedColor === color.id ? `0 8px 24px ${color.hex}40` : undefined,
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl shadow-inner"
                    style={{
                      background: color.hex,
                      border: color.id === 'white' ? '2px solid #ddd' : 'none',
                    }}
                  />
                  <span className="font-display font-bold text-lg" style={{ color: '#333' }}>
                    {color.zh}
                  </span>
                  <span className="font-body font-bold text-sm" style={{ color: color.hex }}>
                    {color.en}
                  </span>
                  {selectedColor === color.id && (
                    <div className="text-xs font-body text-gray-500 text-center leading-tight">
                      {color.example_zh}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 形状认知 */}
        {activeTab === 'shapes' && (
          <div className="page-enter">
            <ParentGuide
              title="🔷 家长引导 · 形状认知"
              steps={[
                '指着形状说："这是圆形！Circle！像太阳一样圆圆的"',
                '用手在空中比划形状，让宝宝跟着做',
                '问宝宝："家里有什么是圆形的？" 一起找找看',
                '让宝宝点击自己认识的形状',
              ]}
              tip="可以用积木或日常物品配合讲解，让宝宝触摸感受形状"
            />

            <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#4A9EBF' }}>
              认识形状，点击试试！
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {shapes.map((shape, i) => (
                <button
                  key={shape.id}
                  onClick={() => handleShapeClick(shape.id)}
                  className={`bounce-btn rounded-3xl p-5 flex flex-col items-center gap-3 transition-all shadow-sm border-2 ${
                    selectedShape === shape.id ? 'celebrate' : ''
                  }`}
                  style={{
                    background: selectedShape === shape.id ? `${shapeColors[i]}20` : 'white',
                    borderColor: selectedShape === shape.id ? shapeColors[i] : `${shapeColors[i]}30`,
                  }}
                >
                  <ShapeSVG id={shape.id} color={shapeColors[i]} />
                  <div className="text-center">
                    <div className="font-display font-bold text-xl" style={{ color: '#333' }}>
                      {shape.zh}
                    </div>
                    <div className="font-body font-bold text-sm" style={{ color: shapeColors[i] }}>
                      {shape.en}
                    </div>
                    {selectedShape === shape.id && (
                      <div className="text-xs font-body text-gray-400 mt-1">
                        {shape.example_zh}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 汉字启蒙 - 支持自定义 */}
        {activeTab === 'characters' && (
          <div className="page-enter" ref={charCardRef} onTouchStart={handleTouchStart as any} onTouchEnd={handleTouchEnd as any}>
            <ParentGuide
              title="字 家长引导 · 汉字启蒙"
              steps={[
                currentCustomChar
                  ? [
                      `大声读出汉字："${currentCustomChar.char}"，拼音是"${currentCustomChar.pinyinTone}"`,
                      `告诉宝宝意思："${currentCustomChar.meaning}"`,
                      '用手指在空中写这个字，让宝宝跟着比划',
                      '问宝宝："这个字怎么读？" 鼓励宝宝大声说出来',
                    ]
                  : [
                      `大声读出汉字："${currentChar.zh}"，拼音是"${currentChar.pinyin}"`,
                      `告诉宝宝意思："${currentChar.zh}就是${currentChar.example_zh}"`,
                      '用手指在空中写这个字，让宝宝跟着比划',
                      '问宝宝："这个字怎么读？" 鼓励宝宝大声说出来',
                    ]
              ].flat()}
              tip="汉字启蒙重在认读，不要求宝宝会写，多重复才能记住"
            />

            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl" style={{ color: '#4A9EBF' }}>
                认识汉字 ({charIndex + 1}/{customCharacters.length})
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setCharIndex(Math.max(0, charIndex - 1))}
                  disabled={charIndex === 0}
                  className="bounce-btn p-2 rounded-xl border-2 disabled:opacity-30"
                  style={{ borderColor: '#6BCFFF40' }}
                >
                  <ChevronLeft className="w-5 h-5 text-blue-400" />
                </button>
                <button
                  onClick={() => setCharIndex(Math.min(customCharacters.length - 1, charIndex + 1))}
                  disabled={charIndex === customCharacters.length - 1}
                  className="bounce-btn p-2 rounded-xl border-2 disabled:opacity-30"
                  style={{ borderColor: '#6BCFFF40' }}
                >
                  <ChevronRight className="w-5 h-5 text-blue-400" />
                </button>
              </div>
            </div>

            {/* 汉字大卡片 - 手机竖屏优化 */}
            {customCharacters.length > 0 && currentCustomChar && (
              <div
                className={`rounded-3xl text-center mb-4 shadow-sm border transition-all ${
                  isMobile ? 'p-6 min-h-96' : 'p-8'
                }`}
                style={{
                  background: '#EBF8FF',
                  borderColor: '#6BCFFF30',
                  cursor: isMobile ? 'grab' : 'default',
                }}
              >
                {showCharImages && (
                  <div className={`mb-2 ${isMobile ? 'text-7xl' : 'text-8xl'}`}>
                    {currentCustomChar.emoji || '📖'}
                  </div>
                )}
                <div
                  className="font-display font-bold mb-2"
                  style={{
                    fontSize: isMobile ? '5rem' : '6rem',
                    lineHeight: 1,
                    color: '#2B6CB0',
                  }}
                >
                  {currentCustomChar.char}
                </div>
                <div className={`text-blue-400 mb-1 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
                  {currentCustomChar.pinyinTone}
                </div>
                <div className={`font-body font-bold text-gray-600 mb-1 ${isMobile ? 'text-lg' : 'text-xl'}`}>
                  {currentCustomChar.meaning}
                </div>
                {currentCustomChar.examples && currentCustomChar.examples.length > 0 && (
                  <>
                    <div className={`font-body text-gray-500 mb-3 ${isMobile ? 'text-sm' : 'text-base'}`}>
                      {currentCustomChar.examples[0]}
                    </div>
                    <button
                      onClick={() => speak(currentCustomChar.char, 'zh-CN', 0.8, 1.2)}
                      className={`rounded-lg text-white font-body font-bold transition-all bounce-btn ${
                        isMobile ? 'px-6 py-3 text-base' : 'px-4 py-2 text-sm'
                      }`}
                      style={{ background: '#6BCFFF' }}
                    >
                      🔊 发音
                    </button>
                  </>
                )}
                {isMobile && (
                  <div className="text-xs text-gray-400 mt-4">
                    👆 上下滑动切换汉字
                  </div>
                )}
              </div>
            )}

            {/* 进度点 - 手机端优化 */}
            <div className={`flex justify-center gap-2 flex-wrap ${isMobile ? 'overflow-x-auto pb-2' : ''}`}>
              {customCharacters.map((char, i) => (
                <button
                  key={char.id}
                  onClick={() => {
                    setCharIndex(i);
                    celebrate();
                  }}
                  className={`bounce-btn rounded-full font-display font-bold transition-all shrink-0 ${
                    isMobile ? 'w-10 h-10 text-base' : 'w-8 h-8 text-sm'
                  }`}
                  style={{
                    background: i === charIndex ? '#6BCFFF' : '#EBF8FF',
                    color: i === charIndex ? 'white' : '#6BCFFF',
                    border: `2px solid ${i === charIndex ? '#6BCFFF' : '#6BCFFF40'}`,
                  }}
                >
                  {char.char}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 字母认知 */}
        {activeTab === 'alphabet' && (
          <div className="page-enter">
            <ParentGuide
              title="🔤 家长引导 · 字母认知"
              steps={[
                `大声说字母名称："这是字母 ${currentAlpha.letter}！"`,
                `说出单词："${currentAlpha.letter} for ${currentAlpha.word_en}，就是${currentAlpha.word_zh}"`,
                '唱字母歌：A B C D E F G...（可以一起唱）',
                `问宝宝："${currentAlpha.letter} 在哪里？" 让宝宝指出来`,
              ]}
              tip="字母学习要配合发音，可以下载字母歌音频辅助"
            />

            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl" style={{ color: '#4A9EBF' }}>
                认识字母 ({alphaIndex + 1}/26)
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setAlphaIndex(Math.max(0, alphaIndex - 1))}
                  disabled={alphaIndex === 0}
                  className="bounce-btn p-2 rounded-xl border-2 disabled:opacity-30"
                  style={{ borderColor: '#6BCFFF40' }}
                >
                  <ChevronLeft className="w-5 h-5 text-blue-400" />
                </button>
                <button
                  onClick={() => setAlphaIndex(Math.min(25, alphaIndex + 1))}
                  disabled={alphaIndex === 25}
                  className="bounce-btn p-2 rounded-xl border-2 disabled:opacity-30"
                  style={{ borderColor: '#6BCFFF40' }}
                >
                  <ChevronRight className="w-5 h-5 text-blue-400" />
                </button>
              </div>
            </div>

            {/* 字母大卡片 */}
            <div
              className="rounded-3xl p-8 text-center mb-4 shadow-sm border"
              style={{ background: '#EBF8FF', borderColor: '#6BCFFF30' }}
            >
              <div className="text-7xl mb-2">{currentAlpha.emoji}</div>
              <div
                className="font-display font-bold mb-1"
                style={{ fontSize: '7rem', lineHeight: 1, color: '#2B6CB0' }}
              >
                {currentAlpha.letter}
              </div>
              <div className="font-body text-xl text-blue-300 mb-2">{currentAlpha.zh}</div>
              <div
                className="font-body font-bold text-2xl mb-1"
                style={{ color: '#2B6CB0' }}
              >
                {currentAlpha.word_en}
              </div>
              <div className="font-body text-lg text-gray-500">{currentAlpha.word_zh}</div>
            </div>

            {/* 字母网格 */}
            <div className="grid grid-cols-6 sm:grid-cols-9 gap-2">
              {alphabet.map((a, i) => (
                <button
                  key={a.letter}
                  onClick={() => setAlphaIndex(i)}
                  className="bounce-btn rounded-2xl p-3 font-display font-bold text-lg transition-all border-2"
                  style={{
                    background: i === alphaIndex ? '#6BCFFF' : 'white',
                    color: i === alphaIndex ? 'white' : '#6BCFFF',
                    border: `2px solid ${i === alphaIndex ? '#6BCFFF' : '#6BCFFF40'}`,
                  }}
                >
                  {a.letter}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
