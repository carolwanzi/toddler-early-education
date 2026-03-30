// ============================================================
// Chinese Characters Database & Auto-Matching System
// 汉字数据库和自动匹配系统
// ============================================================

export interface ChineseCharacter {
  id: string;
  char: string; // 汉字
  pinyin: string; // 拼音 (如: mā, bà)
  pinyinTone: string; // 带声调的拼音 (如: mā, bà)
  meaning: string; // 释义
  examples: string[]; // 例句 (3-5个)
  imageUrl?: string; // 图片URL
  emoji?: string; // 备用emoji
  category?: string; // 分类 (如: 动物, 植物, 人物等)
}

// 内置汉字数据库（包含常见的3岁宝宝学习汉字）
const BUILT_IN_CHARACTERS: Record<string, ChineseCharacter> = {
  '妈': {
    id: 'char-ma',
    char: '妈',
    pinyin: 'mā',
    pinyinTone: 'mā',
    meaning: '母亲，女性长辈',
    examples: ['妈妈爱你', '妈妈在家', '找妈妈'],
    emoji: '👩',
    category: '人物',
  },
  '爸': {
    id: 'char-ba',
    char: '爸',
    pinyin: 'bà',
    pinyinTone: 'bà',
    meaning: '父亲，男性长辈',
    examples: ['爸爸回家', '爸爸工作', '找爸爸'],
    emoji: '👨',
    category: '人物',
  },
  '宝': {
    id: 'char-bao',
    char: '宝',
    pinyin: 'bǎo',
    pinyinTone: 'bǎo',
    meaning: '珍贵的东西，亲爱的',
    examples: ['宝宝很聪明', '这是我的宝贝', '宝宝睡觉'],
    emoji: '👶',
    category: '人物',
  },
  '家': {
    id: 'char-jia',
    char: '家',
    pinyin: 'jiā',
    pinyinTone: 'jiā',
    meaning: '住的地方，家庭',
    examples: ['回家了', '我的家', '家里有爸爸妈妈'],
    emoji: '🏠',
    category: '地点',
  },
  '好': {
    id: 'char-hao',
    char: '好',
    pinyin: 'hǎo',
    pinyinTone: 'hǎo',
    meaning: '优良的，美好的',
    examples: ['很好', '好孩子', '好吃'],
    emoji: '👍',
    category: '形容词',
  },
  '大': {
    id: 'char-da',
    char: '大',
    pinyin: 'dà',
    pinyinTone: 'dà',
    meaning: '体积或面积广阔的',
    examples: ['大象', '大苹果', '大树'],
    emoji: '📏',
    category: '形容词',
  },
  '小': {
    id: 'char-xiao',
    char: '小',
    pinyin: 'xiǎo',
    pinyinTone: 'xiǎo',
    meaning: '体积或面积狭小的',
    examples: ['小猫', '小花', '小手'],
    emoji: '👌',
    category: '形容词',
  },
  '吃': {
    id: 'char-chi',
    char: '吃',
    pinyin: 'chī',
    pinyinTone: 'chī',
    meaning: '把食物放进嘴里咀嚼',
    examples: ['吃饭', '吃水果', '吃糖'],
    emoji: '🍽️',
    category: '动作',
  },
  '睡': {
    id: 'char-shui',
    char: '睡',
    pinyin: 'shuì',
    pinyinTone: 'shuì',
    meaning: '闭上眼睛休息',
    examples: ['睡觉', '睡着了', '宝宝睡觉'],
    emoji: '😴',
    category: '动作',
  },
  '玩': {
    id: 'char-wan',
    char: '玩',
    pinyin: 'wán',
    pinyinTone: 'wán',
    meaning: '进行游戏或娱乐活动',
    examples: ['玩玩具', '一起玩', '玩游戏'],
    emoji: '🎮',
    category: '动作',
  },
};

/**
 * 获取汉字数据（从内置库或自定义库）
 */
export function getCharacterData(char: string): ChineseCharacter | null {
  return BUILT_IN_CHARACTERS[char] || null;
}

/**
 * 自动匹配汉字数据
 * 如果数据库中没有，则返回基础结构供手动编辑
 */
export function autoMatchCharacter(char: string): ChineseCharacter {
  const existing = getCharacterData(char);
  if (existing) return existing;

  // 返回基础结构
  return {
    id: `char-${char}-${Date.now()}`,
    char,
    pinyin: '', // 需要手动填写
    pinyinTone: '',
    meaning: '',
    examples: [],
    emoji: '📖',
    category: '自定义',
  };
}

/**
 * 获取所有内置汉字
 */
export function getAllBuiltInCharacters(): ChineseCharacter[] {
  return Object.values(BUILT_IN_CHARACTERS);
}

/**
 * 获取自定义汉字列表（从localStorage）
 */
export function getCustomCharacters(): ChineseCharacter[] {
  try {
    const saved = localStorage.getItem('custom-characters');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

/**
 * 保存自定义汉字
 */
export function saveCustomCharacters(characters: ChineseCharacter[]): void {
  localStorage.setItem('custom-characters', JSON.stringify(characters));
}

/**
 * 添加自定义汉字
 */
export function addCustomCharacter(character: ChineseCharacter): void {
  const custom = getCustomCharacters();
  const exists = custom.findIndex((c) => c.char === character.char);
  if (exists >= 0) {
    custom[exists] = character;
  } else {
    custom.push(character);
  }
  saveCustomCharacters(custom);
}

/**
 * 删除自定义汉字
 */
export function deleteCustomCharacter(charId: string): void {
  const custom = getCustomCharacters();
  const filtered = custom.filter((c) => c.id !== charId);
  saveCustomCharacters(filtered);
}

/**
 * 获取合并后的汉字列表（内置 + 自定义）
 */
export function getMergedCharacters(): ChineseCharacter[] {
  const builtin = Object.values(BUILT_IN_CHARACTERS);
  const custom = getCustomCharacters();
  
  // 自定义汉字优先覆盖内置
  const charMap = new Map<string, ChineseCharacter>();
  builtin.forEach((c) => charMap.set(c.char, c));
  custom.forEach((c) => charMap.set(c.char, c));
  
  return Array.from(charMap.values());
}

/**
 * 批量导入汉字（从文本或数组）
 */
export function importCharacters(chars: string[]): ChineseCharacter[] {
  return chars.map((char) => autoMatchCharacter(char));
}

/**
 * 获取汉字的拼音（用于发音）
 */
export function getCharacterPinyin(char: string): string {
  const data = getCharacterData(char);
  return data?.pinyinTone || '';
}

/**
 * 获取汉字的释义
 */
export function getCharacterMeaning(char: string): string {
  const data = getCharacterData(char);
  return data?.meaning || '（未知释义）';
}

/**
 * 获取汉字的例句
 */
export function getCharacterExamples(char: string): string[] {
  const data = getCharacterData(char);
  return data?.examples || [];
}
