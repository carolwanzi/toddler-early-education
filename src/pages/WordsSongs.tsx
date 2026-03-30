// ============================================================
// WordsSongs 语言花园模块
// 涵盖: 儿歌学唱 / 词汇卡片
// 设计风格: 薰衣草紫主题，温柔优雅
// ============================================================
import { useState, useCallback } from 'react';
import { NavBar } from '@/components/NavBar';
import { ParentGuide } from '@/components/ParentGuide';
import { StarCelebration, useStarCelebration } from '@/components/StarCelebration';
import { songs } from '@/lib/content';
import { Play, Pause, ChevronLeft, ChevronRight, Music, Volume2 } from 'lucide-react';
import { playSongMelody, playSongRhythm, playVocabCategorySound, playVocabSound } from '@/lib/songAudio';
import { resumeAudioContext } from '@/lib/audioSynthesizer';
import { speak } from '@/lib/textToSpeech';

type Tab = 'songs' | 'vocab';

const VOCAB_CATEGORIES = [
  {
    id: 'body',
    zh: '身体部位',
    en: 'Body Parts',
    emoji: '🧒',
    items: [
      { zh: '头', en: 'Head', emoji: '🧠', desc_zh: '我们用头来思考', desc_en: 'We think with our head' },
      { zh: '眼睛', en: 'Eyes', emoji: '👁️', desc_zh: '眼睛用来看东西', desc_en: 'Eyes are for seeing' },
      { zh: '鼻子', en: 'Nose', emoji: '👃', desc_zh: '鼻子用来闻气味', desc_en: 'Nose is for smelling' },
      { zh: '嘴巴', en: 'Mouth', emoji: '👄', desc_zh: '嘴巴用来说话和吃饭', desc_en: 'Mouth is for talking and eating' },
      { zh: '耳朵', en: 'Ears', emoji: '👂', desc_zh: '耳朵用来听声音', desc_en: 'Ears are for hearing' },
      { zh: '手', en: 'Hands', emoji: '🤲', desc_zh: '手可以拿东西', desc_en: 'Hands can hold things' },
      { zh: '脚', en: 'Feet', emoji: '🦶', desc_zh: '脚用来走路', desc_en: 'Feet are for walking' },
      { zh: '肚子', en: 'Tummy', emoji: '🫃', desc_zh: '肚子饿了要吃饭', desc_en: 'Tummy gets hungry' },
    ],
  },
  {
    id: 'weather',
    zh: '天气',
    en: 'Weather',
    emoji: '🌤️',
    items: [
      { zh: '晴天', en: 'Sunny', emoji: '☀️', desc_zh: '太阳出来了，好暖和', desc_en: 'The sun is out, so warm!' },
      { zh: '下雨', en: 'Rainy', emoji: '🌧️', desc_zh: '下雨了，要打伞', desc_en: 'It\'s raining, bring an umbrella!' },
      { zh: '下雪', en: 'Snowy', emoji: '❄️', desc_zh: '下雪了，好冷啊', desc_en: 'It\'s snowing, so cold!' },
      { zh: '刮风', en: 'Windy', emoji: '💨', desc_zh: '风吹来了，树叶飞', desc_en: 'The wind blows, leaves fly!' },
      { zh: '彩虹', en: 'Rainbow', emoji: '🌈', desc_zh: '雨后有彩虹，真美', desc_en: 'Rainbow after rain, so beautiful!' },
      { zh: '云朵', en: 'Cloud', emoji: '☁️', desc_zh: '白云像棉花糖', desc_en: 'Clouds look like cotton candy!' },
    ],
  },
  {
    id: 'family',
    zh: '家庭成员',
    en: 'Family',
    emoji: '👨‍👩‍👧',
    items: [
      { zh: '爸爸', en: 'Daddy', emoji: '👨', desc_zh: '爸爸是家里的大树', desc_en: 'Daddy is the big tree of the family' },
      { zh: '妈妈', en: 'Mommy', emoji: '👩', desc_zh: '妈妈最温柔了', desc_en: 'Mommy is the gentlest' },
      { zh: '宝宝', en: 'Baby', emoji: '👶', desc_zh: '宝宝是家里的小天使', desc_en: 'Baby is the little angel' },
      { zh: '爷爷', en: 'Grandpa', emoji: '👴', desc_zh: '爷爷头发白白的', desc_en: 'Grandpa has white hair' },
      { zh: '奶奶', en: 'Grandma', emoji: '👵', desc_zh: '奶奶做饭最好吃', desc_en: 'Grandma cooks the best food' },
    ],
  },
];

export default function WordsSongs() {
  const [activeTab, setActiveTab] = useState<Tab>('songs');
  const [songIndex, setSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [vocabCat, setVocabCat] = useState(0);
  const [selectedVocab, setSelectedVocab] = useState<number | null>(null);
  const { celebrating, celebrate, onComplete } = useStarCelebration();

  const currentSong = songs[songIndex];

  const handlePlayToggle = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      setCurrentLine(0);
    } else {
      resumeAudioContext();
      setIsPlaying(true);
      setCurrentLine(0);
      
      // 播放儿歌旋律和伴奏
      playSongMelody(currentSong.id);
      playSongRhythm(120, 4);
      
      // 模拟歌词逐行高亮
      let line = 0;
      const interval = setInterval(() => {
        line++;
        setCurrentLine(line);
        if (line >= currentSong.lyrics_zh.length) {
          clearInterval(interval);
          setIsPlaying(false);
          setCurrentLine(0);
          celebrate();
        }
      }, 2000);
    }
  }, [isPlaying, currentSong, celebrate]);

  const handleVocabClick = useCallback((i: number) => {
    resumeAudioContext();
    setSelectedVocab(i);
    playVocabSound();
    celebrate();
  }, [celebrate]);

  const TABS: { id: Tab; zh: string; en: string; emoji: string }[] = [
    { id: 'songs', zh: '儿歌', en: 'Songs', emoji: '🎵' },
    { id: 'vocab', zh: '词汇', en: 'Words', emoji: '📖' },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <NavBar
        title="语言花园"
        subtitle="Words & Songs"
        showBack
        mascot="🐰"
        color="#9B59B6"
      />
      <StarCelebration active={celebrating} onComplete={onComplete} />

      <div className="container py-4">
        {/* Tab切换 */}
        <div className="flex gap-3 mb-5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-body font-bold text-sm transition-all bounce-btn"
              style={{
                background: activeTab === tab.id ? '#C77DFF' : 'white',
                color: activeTab === tab.id ? 'white' : '#9B59B6',
                border: `2px solid ${activeTab === tab.id ? '#C77DFF' : '#C77DFF40'}`,
                boxShadow: activeTab === tab.id ? '0 4px 12px #C77DFF40' : 'none',
              }}
            >
              <span className="text-lg">{tab.emoji}</span>
              <span>{tab.zh}</span>
              <span className="text-xs opacity-70">{tab.en}</span>
            </button>
          ))}
        </div>

        {/* 儿歌 */}
        {activeTab === 'songs' && (
          <div className="page-enter">
            <ParentGuide
              title="🎵 家长引导 · 儿歌时间"
              steps={[
                `告诉宝宝："我们来唱《${currentSong.title_zh}》！"`,
                '点击播放按钮，跟着歌词一起唱',
                '做出对应的动作，让宝宝跟着模仿',
                '唱完后一起鼓掌，问宝宝喜不喜欢',
              ]}
              tip="儿歌要反复唱，宝宝通过重复才能记住歌词和旋律"
            />

            {/* 歌曲选择 */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {songs.map((song, i) => (
                <button
                  key={song.id}
                  onClick={() => {
                    resumeAudioContext();
                    setSongIndex(i);
                    setIsPlaying(false);
                    setCurrentLine(0);
                    playSongMelody(song.id);
                  }}
                  className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl font-body text-sm font-bold transition-all bounce-btn"
                  style={{
                    background: i === songIndex ? '#C77DFF' : '#F5F0FF',
                    color: i === songIndex ? 'white' : '#9B59B6',
                    border: `2px solid ${i === songIndex ? '#C77DFF' : '#C77DFF20'}`,
                  }}
                >
                  <span>{song.emoji}</span>
                  <span>{song.title_zh}</span>
                </button>
              ))}
            </div>

            {/* 歌词卡片 */}
            <div
              className="rounded-3xl p-6 mb-4 border"
              style={{ background: '#F5F0FF', borderColor: '#C77DFF30' }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display font-bold text-xl" style={{ color: '#6B21A8' }}>
                    {currentSong.emoji} {currentSong.title_zh}
                  </h3>
                  <p className="font-body text-sm text-purple-400">{currentSong.title_en}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      resumeAudioContext();
                      speak(currentSong.title_zh, 'zh-CN', 0.9);
                    }}
                    className="bounce-btn w-12 h-12 rounded-full flex items-center justify-center shadow-md"
                    style={{ background: '#FFB6C1' }}
                    title="播放歌名"
                  >
                    <Volume2 className="w-5 h-5 text-white" />
                  </button>
                  <button
                    onClick={handlePlayToggle}
                    className="bounce-btn w-14 h-14 rounded-full flex items-center justify-center shadow-lg pulse-glow"
                    style={{ background: '#C77DFF' }}
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 text-white" />
                    ) : (
                      <Play className="w-6 h-6 text-white ml-0.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* 双语歌词 */}
              <div className="space-y-3">
                {currentSong.lyrics_zh.map((line, i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-3 transition-all"
                    style={{
                      background: isPlaying && i === currentLine - 1
                        ? '#C77DFF20'
                        : 'transparent',
                      borderLeft: isPlaying && i === currentLine - 1
                        ? '3px solid #C77DFF'
                        : '3px solid transparent',
                    }}
                  >
                    <p
                      className="font-body font-bold text-base"
                      style={{
                        color: isPlaying && i === currentLine - 1 ? '#6B21A8' : '#4A4A6A',
                      }}
                    >
                      {line}
                    </p>
                    <p className="font-body text-sm text-purple-300 mt-0.5">
                      {currentSong.lyrics_en[i]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 动作提示 */}
            <div
              className="rounded-2xl p-4 border"
              style={{ background: '#FAF5FF', borderColor: '#C77DFF20' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Music className="w-4 h-4 text-purple-400" />
                <span className="font-body font-bold text-sm text-purple-600">动作提示 · Actions</span>
              </div>
              <div className="space-y-1.5">
                {currentSong.actions.map((action, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <span className="text-purple-300 font-number text-xs">0{i + 1}</span>
                    <span className="font-body text-sm text-gray-600">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 词汇 */}
        {activeTab === 'vocab' && (
          <div className="page-enter">
            <ParentGuide
              title="📖 家长引导 · 词汇学习"
              steps={[
                '指着图片说出中文和英文名称',
                '用夸张的表情和声音让宝宝感兴趣',
                '问宝宝："这是什么？" 等待宝宝回答',
                '让宝宝点击自己认识的词汇卡片',
              ]}
              tip="词汇学习要结合实际生活，在日常中反复提及"
            />

            {/* 分类选择 */}
            <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
              {VOCAB_CATEGORIES.map((cat, i) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    resumeAudioContext();
                    setVocabCat(i);
                    setSelectedVocab(null);
                    playVocabCategorySound(cat.id);
                  }}
                  className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl font-body text-sm font-bold transition-all bounce-btn"
                  style={{
                    background: i === vocabCat ? '#C77DFF' : '#F5F0FF',
                    color: i === vocabCat ? 'white' : '#9B59B6',
                    border: `2px solid ${i === vocabCat ? '#C77DFF' : '#C77DFF20'}`,
                  }}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.zh}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {VOCAB_CATEGORIES[vocabCat].items.map((item, i) => (
                <button
                  key={i}
                  onClick={() => handleVocabClick(i)}
                  className={`bounce-btn rounded-3xl p-4 text-center transition-all border-2 group ${
                    selectedVocab === i ? 'celebrate' : ''
                  }`}
                  style={{
                    background: selectedVocab === i ? '#F5F0FF' : 'white',
                    borderColor: selectedVocab === i ? '#C77DFF' : '#C77DFF20',
                    boxShadow: selectedVocab === i ? '0 8px 24px #C77DFF30' : '0 2px 8px rgba(0,0,0,0.05)',
                  }}
                >
                  <div className="text-5xl mb-2">{item.emoji}</div>
                  <div className="flex items-center justify-center gap-1">
                    <div className="font-display font-bold text-lg" style={{ color: '#333' }}>
                      {item.zh}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        resumeAudioContext();
                        speak(item.zh, 'zh-CN', 0.85);
                      }}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-purple-100"
                      title="播放发音"
                    >
                      <Volume2 className="w-4 h-4" style={{ color: '#C77DFF' }} />
                    </button>
                  </div>
                  <div className="font-body font-bold text-sm text-purple-400">{item.en}</div>
                  {selectedVocab === i && (
                    <div className="mt-2 text-xs font-body text-gray-500 leading-relaxed">
                      {item.desc_zh}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
