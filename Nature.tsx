// ============================================================
// Nature 自然探索模块
// 涵盖: 动物认知 / 食物认知 / 交通工具
// 设计风格: 薄荷绿主题，清新自然
// ============================================================
import { useState, useCallback } from 'react';
import { NavBar } from '@/components/NavBar';
import { ParentGuide } from '@/components/ParentGuide';
import { StarCelebration, useStarCelebration } from '@/components/StarCelebration';
import { animals, foods, vehicles } from '@/lib/content';
import {
  playCatSound,
  playDogSound,
  playRabbitSound,
  playDuckSound,
  playElephantSound,
  playLionSound,
  playPandaSound,
  playPenguinSound,
  resumeAudioContext,
} from '@/lib/audioSynthesizer';

type Tab = 'animals' | 'foods' | 'vehicles';

const TABS: { id: Tab; zh: string; en: string; emoji: string }[] = [
  { id: 'animals', zh: '动物', en: 'Animals', emoji: '🐾' },
  { id: 'foods', zh: '食物', en: 'Foods', emoji: '🍎' },
  { id: 'vehicles', zh: '交通', en: 'Vehicles', emoji: '🚗' },
];

export default function Nature() {
  const [activeTab, setActiveTab] = useState<Tab>('animals');
  const [selectedAnimal, setSelectedAnimal] = useState<string | null>(null);
  const [selectedFood, setSelectedFood] = useState<string | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [showSound, setShowSound] = useState<string | null>(null);
  const { celebrating, celebrate, onComplete } = useStarCelebration();

  const handleAnimalClick = useCallback((id: string) => {
    resumeAudioContext();
    setSelectedAnimal(id);
    setShowSound(id);
    celebrate();
    
    // 播放对应的动物叫声
    const soundMap: { [key: string]: () => void } = {
      cat: playCatSound,
      dog: playDogSound,
      rabbit: playRabbitSound,
      duck: playDuckSound,
      elephant: playElephantSound,
      lion: playLionSound,
      panda: playPandaSound,
      penguin: playPenguinSound,
    };
    
    if (soundMap[id]) {
      soundMap[id]();
    }
    
    setTimeout(() => setShowSound(null), 2000);
  }, [celebrate]);

  const handleFoodClick = useCallback((id: string) => {
    resumeAudioContext();
    setSelectedFood(id);
    celebrate();
  }, [celebrate]);

  const handleVehicleClick = useCallback((id: string) => {
    resumeAudioContext();
    setSelectedVehicle(id);
    setShowSound(id);
    celebrate();
    setTimeout(() => setShowSound(null), 2000);
  }, [celebrate]);

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      <NavBar
        title="自然探索"
        subtitle="Animals & Nature"
        showBack
        mascot="🦌"
        color="#2E8B57"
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
                background: activeTab === tab.id ? '#6BCB77' : 'white',
                color: activeTab === tab.id ? 'white' : '#2E8B57',
                border: `2px solid ${activeTab === tab.id ? '#6BCB77' : '#6BCB7740'}`,
                boxShadow: activeTab === tab.id ? '0 4px 12px #6BCB7740' : 'none',
              }}
            >
              <span className="text-xl">{tab.emoji}</span>
              <span>{tab.zh}</span>
            </button>
          ))}
        </div>

        {/* 动物认知 */}
        {activeTab === 'animals' && (
          <div className="page-enter">
            <ParentGuide
              title="🐾 家长引导 · 认识动物"
              steps={[
                '指着动物说名字，并模仿动物叫声',
                '问宝宝："小猫怎么叫？" 引导宝宝模仿',
                '说说动物住在哪里，吃什么',
                '让宝宝点击自己认识的动物',
              ]}
              tip="模仿动物叫声是宝宝最喜欢的互动，家长要夸张一点！"
            />

            <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#2E8B57' }}>
              点击动物，听它叫！
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {animals.map((animal) => (
                <button
                  key={animal.id}
                  onClick={() => handleAnimalClick(animal.id)}
                  className={`bounce-btn rounded-3xl p-4 text-center transition-all border-2 relative overflow-hidden ${
                    selectedAnimal === animal.id ? 'celebrate' : ''
                  }`}
                  style={{
                    background: selectedAnimal === animal.id ? '#F0FFF4' : 'white',
                    borderColor: selectedAnimal === animal.id ? '#6BCB77' : '#6BCB7720',
                    boxShadow: selectedAnimal === animal.id ? '0 8px 24px #6BCB7730' : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  {/* 声音气泡 */}
                  {showSound === animal.id && (
                    <div
                      className="absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-body font-bold text-white page-enter"
                      style={{ background: '#6BCB77' }}
                    >
                      {animal.sound_zh}!
                    </div>
                  )}

                  <div className="text-5xl mb-2">{animal.emoji}</div>
                  <div className="font-display font-bold text-lg" style={{ color: '#1A4731' }}>
                    {animal.zh}
                  </div>
                  <div className="font-body font-bold text-sm text-green-500">{animal.en}</div>

                  {selectedAnimal === animal.id && (
                    <div className="mt-2 space-y-1">
                      <div className="text-xs font-body text-green-600 font-bold">
                        {animal.sound_zh} · {animal.sound_en}
                      </div>
                      <div className="text-xs font-body text-gray-400 leading-tight">
                        {animal.fun_fact_zh}
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 食物认知 */}
        {activeTab === 'foods' && (
          <div className="page-enter">
            <ParentGuide
              title="🍎 家长引导 · 认识食物"
              steps={[
                '指着食物说名字，描述颜色和味道',
                '问宝宝："你喜欢吃什么？" 让宝宝指出来',
                '说说食物的颜色："苹果是红色的"',
                '讨论食物的味道："甜甜的还是酸酸的？"',
              ]}
              tip="结合实际吃饭时间讲解，效果最好！"
            />

            <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#2E8B57' }}>
              认识食物，说说味道！
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {foods.map((food) => (
                <button
                  key={food.id}
                  onClick={() => handleFoodClick(food.id)}
                  className={`bounce-btn rounded-3xl p-4 text-center transition-all border-2 ${
                    selectedFood === food.id ? 'celebrate' : ''
                  }`}
                  style={{
                    background: selectedFood === food.id ? '#F0FFF4' : 'white',
                    borderColor: selectedFood === food.id ? '#6BCB77' : '#6BCB7720',
                    boxShadow: selectedFood === food.id ? '0 8px 24px #6BCB7730' : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <div className="text-5xl mb-2">{food.emoji}</div>
                  <div className="font-display font-bold text-lg" style={{ color: '#1A4731' }}>
                    {food.zh}
                  </div>
                  <div className="font-body font-bold text-sm text-green-500">{food.en}</div>

                  {selectedFood === food.id && (
                    <div className="mt-2 space-y-1">
                      <div
                        className="text-xs font-body font-bold px-2 py-0.5 rounded-full inline-block"
                        style={{ background: '#6BCB7720', color: '#2E8B57' }}
                      >
                        {food.color_zh} · {food.color_en}
                      </div>
                      <div className="text-xs font-body text-gray-500">{food.taste_zh}</div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 交通工具 */}
        {activeTab === 'vehicles' && (
          <div className="page-enter">
            <ParentGuide
              title="🚗 家长引导 · 交通工具"
              steps={[
                '指着交通工具说名字，模仿它的声音',
                '问宝宝："飞机在哪里飞？" 引导宝宝指向天空',
                '讨论交通工具的用途："火车在铁轨上跑"',
                '让宝宝点击自己认识的交通工具',
              ]}
              tip="外出时指着真实的交通工具讲解，宝宝会记得更牢"
            />

            <h2 className="font-display font-bold text-xl mb-4" style={{ color: '#2E8B57' }}>
              交通工具，出发啦！
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {vehicles.map((vehicle) => (
                <button
                  key={vehicle.id}
                  onClick={() => handleVehicleClick(vehicle.id)}
                  className={`bounce-btn rounded-3xl p-5 text-center transition-all border-2 relative overflow-hidden ${
                    selectedVehicle === vehicle.id ? 'celebrate' : ''
                  }`}
                  style={{
                    background: selectedVehicle === vehicle.id ? '#F0FFF4' : 'white',
                    borderColor: selectedVehicle === vehicle.id ? '#6BCB77' : '#6BCB7720',
                    boxShadow: selectedVehicle === vehicle.id ? '0 8px 24px #6BCB7730' : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  {/* 声音气泡 */}
                  {showSound === vehicle.id && (
                    <div
                      className="absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-body font-bold text-white page-enter"
                      style={{ background: '#6BCB77' }}
                    >
                      {vehicle.sound_zh}!
                    </div>
                  )}

                  <div className="text-6xl mb-2">{vehicle.emoji}</div>
                  <div className="font-display font-bold text-xl" style={{ color: '#1A4731' }}>
                    {vehicle.zh}
                  </div>
                  <div className="font-body font-bold text-sm text-green-500 mb-1">{vehicle.en}</div>

                  {selectedVehicle === vehicle.id && (
                    <div className="mt-2 space-y-1">
                      <div className="text-xs font-body font-bold text-green-600">
                        {vehicle.sound_zh} · {vehicle.sound_en}
                      </div>
                      <div className="text-xs font-body text-gray-500">{vehicle.use_zh}</div>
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
