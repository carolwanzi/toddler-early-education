// ============================================================
// Character Manager - 自定义汉字管理组件
// 设计风格: 日式水彩插画清新风
// ============================================================
import { useState } from 'react';
import { ChevronLeft, Plus, Trash2, Edit2, Volume2, Eye, EyeOff } from 'lucide-react';
import type { ChineseCharacter } from '@/lib/chineseCharacters';
import {
  getCustomCharacters,
  addCustomCharacter,
  deleteCustomCharacter,
  getMergedCharacters,
} from '@/lib/chineseCharacters';
import { speak } from '@/lib/textToSpeech';

interface CharacterManagerProps {
  onBack: () => void;
}

export function CharacterManager({ onBack }: CharacterManagerProps) {
  const [characters, setCharacters] = useState<ChineseCharacter[]>(getMergedCharacters());
  const [editingChar, setEditingChar] = useState<ChineseCharacter | null>(null);
  const [showImages, setShowImages] = useState(true);
  const [newCharInput, setNewCharInput] = useState('');

  const handleAddCharacter = () => {
    if (!newCharInput.trim()) return;

    const char = newCharInput.trim()[0]; // 只取第一个字符
    const newChar: ChineseCharacter = {
      id: `char-${char}-${Date.now()}`,
      char,
      pinyin: '',
      pinyinTone: '',
      meaning: '',
      examples: [],
      emoji: '📖',
      category: '自定义',
    };

    addCustomCharacter(newChar);
    setCharacters(getMergedCharacters());
    setNewCharInput('');
    setEditingChar(newChar);
  };

  const handleSaveCharacter = (updated: ChineseCharacter) => {
    addCustomCharacter(updated);
    setCharacters(getMergedCharacters());
    setEditingChar(null);
  };

  const handleDeleteCharacter = (charId: string) => {
    deleteCustomCharacter(charId);
    setCharacters(getMergedCharacters());
  };

  const handleSpeak = (char: string, pinyin: string) => {
    speak(char, 'zh-CN', 0.8, 1.2);
  };

  if (editingChar) {
    return (
      <CharacterEditor
        character={editingChar}
        onSave={handleSaveCharacter}
        onCancel={() => setEditingChar(null)}
      />
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-40 flex items-center justify-between p-4 border-b"
        style={{
          background: 'white',
          borderColor: 'oklch(0.92 0.02 85)',
        }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-body font-bold text-sm"
          style={{ color: 'oklch(0.35 0.06 55)' }}
        >
          <ChevronLeft className="w-5 h-5" />
          返回
        </button>
        <h1 className="font-display font-bold text-lg" style={{ color: 'oklch(0.35 0.06 55)' }}>
          自定义汉字
        </h1>
        <button
          onClick={() => setShowImages(!showImages)}
          className="p-2 rounded-lg transition-colors"
          style={{
            background: showImages ? 'oklch(0.68 0.18 40)' : 'oklch(0.92 0.02 85)',
            color: showImages ? 'white' : 'oklch(0.35 0.06 55)',
          }}
        >
          {showImages ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
        </button>
      </div>

      {/* Content */}
      <div className="container py-6">
        {/* Add New Character */}
        <div
          className="rounded-3xl p-6 mb-6"
          style={{
            background: 'linear-gradient(135deg, oklch(0.97 0.02 85), oklch(0.95 0.03 90))',
            border: '1px solid oklch(0.90 0.02 85)',
          }}
        >
          <h2 className="font-display font-bold text-lg mb-4" style={{ color: 'oklch(0.35 0.06 55)' }}>
            添加新汉字
          </h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={newCharInput}
              onChange={(e) => setNewCharInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCharacter()}
              placeholder="输入汉字..."
              maxLength={1}
              className="flex-1 px-4 py-3 rounded-2xl border-2 font-display text-2xl text-center"
              style={{
                borderColor: 'oklch(0.68 0.18 40)',
                background: 'white',
              }}
            />
            <button
              onClick={handleAddCharacter}
              className="px-6 py-3 rounded-2xl font-body font-bold text-white flex items-center gap-2 transition-all"
              style={{ background: 'oklch(0.68 0.18 40)' }}
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">添加</span>
            </button>
          </div>
        </div>

        {/* Characters List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {characters.map((char) => (
            <div
              key={char.id}
              className="rounded-3xl p-4 border-2 transition-all hover:shadow-lg"
              style={{
                background: 'white',
                borderColor: 'oklch(0.92 0.02 85)',
              }}
            >
              {/* 汉字展示 */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="font-display text-4xl font-bold mb-1" style={{ color: 'oklch(0.35 0.06 55)' }}>
                    {char.char}
                  </div>
                  <div className="font-body text-sm" style={{ color: 'oklch(0.55 0.06 45)' }}>
                    {char.pinyinTone || '(未设置)'}
                  </div>
                </div>
                {showImages && (
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ background: 'oklch(0.95 0.02 85)' }}>
                    {char.emoji || '📖'}
                  </div>
                )}
              </div>

              {/* 释义 */}
              {char.meaning && (
                <p className="text-xs font-body text-gray-500 mb-3 line-clamp-2">
                  {char.meaning}
                </p>
              )}

              {/* 例句 */}
              {char.examples && char.examples.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-body font-bold text-gray-400 mb-1">例句:</p>
                  <p className="text-xs font-body text-gray-600 line-clamp-2">
                    {char.examples[0]}
                  </p>
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleSpeak(char.char, char.pinyinTone || char.pinyin)}
                  className="flex-1 px-3 py-2 rounded-lg flex items-center justify-center gap-1 text-white text-sm font-body font-bold transition-all"
                  style={{ background: 'oklch(0.68 0.18 40)' }}
                >
                  <Volume2 className="w-4 h-4" />
                  <span className="hidden sm:inline">发音</span>
                </button>
                <button
                  onClick={() => setEditingChar(char)}
                  className="px-3 py-2 rounded-lg border-2 transition-all"
                  style={{
                    borderColor: 'oklch(0.68 0.18 40)',
                    color: 'oklch(0.68 0.18 40)',
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteCharacter(char.id)}
                  className="px-3 py-2 rounded-lg border-2 transition-all"
                  style={{
                    borderColor: 'oklch(0.577 0.245 27.325)',
                    color: 'oklch(0.577 0.245 27.325)',
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Character Editor - 汉字编辑器
// ============================================================
interface CharacterEditorProps {
  character: ChineseCharacter;
  onSave: (char: ChineseCharacter) => void;
  onCancel: () => void;
}

function CharacterEditor({ character, onSave, onCancel }: CharacterEditorProps) {
  const [char, setChar] = useState(character);
  const [examples, setExamples] = useState(character.examples.join('\n'));

  const handleSave = () => {
    onSave({
      ...char,
      examples: examples
        .split('\n')
        .map((e) => e.trim())
        .filter((e) => e),
    });
  };

  return (
    <div className="min-h-screen" style={{ background: 'oklch(0.985 0.008 85)' }}>
      {/* Header */}
      <div
        className="sticky top-0 z-40 flex items-center justify-between p-4 border-b"
        style={{
          background: 'white',
          borderColor: 'oklch(0.92 0.02 85)',
        }}
      >
        <button
          onClick={onCancel}
          className="font-body font-bold text-sm"
          style={{ color: 'oklch(0.35 0.06 55)' }}
        >
          取消
        </button>
        <h1 className="font-display font-bold text-lg" style={{ color: 'oklch(0.35 0.06 55)' }}>
          编辑汉字
        </h1>
        <button
          onClick={handleSave}
          className="font-body font-bold text-sm px-4 py-2 rounded-lg text-white"
          style={{ background: 'oklch(0.68 0.18 40)' }}
        >
          保存
        </button>
      </div>

      {/* Content */}
      <div className="container py-6 max-w-2xl">
        <div
          className="rounded-3xl p-6"
          style={{
            background: 'white',
            border: '1px solid oklch(0.92 0.02 85)',
          }}
        >
          {/* 汉字 */}
          <div className="mb-6">
            <label className="block font-body font-bold text-sm mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>
              汉字
            </label>
            <div className="font-display text-5xl font-bold text-center py-6" style={{ color: 'oklch(0.35 0.06 55)' }}>
              {char.char}
            </div>
          </div>

          {/* 拼音 */}
          <div className="mb-6">
            <label className="block font-body font-bold text-sm mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>
              拼音（带声调）
            </label>
            <input
              type="text"
              value={char.pinyinTone}
              onChange={(e) => setChar({ ...char, pinyinTone: e.target.value })}
              placeholder="如: mā, bà, hǎo"
              className="w-full px-4 py-3 rounded-2xl border-2"
              style={{ borderColor: 'oklch(0.92 0.02 85)' }}
            />
          </div>

          {/* 释义 */}
          <div className="mb-6">
            <label className="block font-body font-bold text-sm mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>
              释义
            </label>
            <textarea
              value={char.meaning}
              onChange={(e) => setChar({ ...char, meaning: e.target.value })}
              placeholder="简要说明汉字的含义"
              rows={3}
              className="w-full px-4 py-3 rounded-2xl border-2 font-body text-sm"
              style={{ borderColor: 'oklch(0.92 0.02 85)' }}
            />
          </div>

          {/* 例句 */}
          <div className="mb-6">
            <label className="block font-body font-bold text-sm mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>
              例句（每行一个）
            </label>
            <textarea
              value={examples}
              onChange={(e) => setExamples(e.target.value)}
              placeholder="妈妈爱你&#10;妈妈在家&#10;找妈妈"
              rows={4}
              className="w-full px-4 py-3 rounded-2xl border-2 font-body text-sm"
              style={{ borderColor: 'oklch(0.92 0.02 85)' }}
            />
          </div>

          {/* Emoji */}
          <div className="mb-6">
            <label className="block font-body font-bold text-sm mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>
              Emoji（备用图示）
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={char.emoji || ''}
                onChange={(e) => setChar({ ...char, emoji: e.target.value })}
                placeholder="👩"
                maxLength={2}
                className="flex-1 px-4 py-3 rounded-2xl border-2 text-center text-2xl"
                style={{ borderColor: 'oklch(0.92 0.02 85)' }}
              />
              <div className="text-4xl">{char.emoji || '📖'}</div>
            </div>
          </div>

          {/* 分类 */}
          <div className="mb-6">
            <label className="block font-body font-bold text-sm mb-2" style={{ color: 'oklch(0.35 0.06 55)' }}>
              分类
            </label>
            <select
              value={char.category || ''}
              onChange={(e) => setChar({ ...char, category: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl border-2 font-body text-sm"
              style={{ borderColor: 'oklch(0.92 0.02 85)' }}
            >
              <option value="">选择分类</option>
              <option value="人物">人物</option>
              <option value="动物">动物</option>
              <option value="植物">植物</option>
              <option value="地点">地点</option>
              <option value="食物">食物</option>
              <option value="动作">动作</option>
              <option value="形容词">形容词</option>
              <option value="自定义">自定义</option>
            </select>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-3 rounded-2xl border-2 font-body font-bold transition-all"
              style={{
                borderColor: 'oklch(0.92 0.02 85)',
                color: 'oklch(0.35 0.06 55)',
              }}
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 rounded-2xl font-body font-bold text-white transition-all"
              style={{ background: 'oklch(0.68 0.18 40)' }}
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
