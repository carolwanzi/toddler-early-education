// ============================================================
// Achievements - 成就徽章系统
// 设计: 8个可解锁的成就徽章，激励宝宝持续学习
// ============================================================

export interface Achievement {
  id: string;
  name_zh: string;
  name_en: string;
  description_zh: string;
  description_en: string;
  emoji: string;
  icon: string;
  unlockCondition: string;
  color: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface AchievementProgress {
  id: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0-100
}

// 成就徽章库
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'color-master',
    name_zh: '彩虹大师',
    name_en: 'Rainbow Master',
    description_zh: '学完8种颜色',
    description_en: 'Learn all 8 colors',
    emoji: '🌈',
    icon: '🎨',
    unlockCondition: 'colors_8',
    color: '#FF6B6B',
    rarity: 'common',
  },
  {
    id: 'shape-explorer',
    name_zh: '形状探险家',
    name_en: 'Shape Explorer',
    description_zh: '学完6种形状',
    description_en: 'Learn all 6 shapes',
    emoji: '🔷',
    icon: '✨',
    unlockCondition: 'shapes_6',
    color: '#6BCFFF',
    rarity: 'common',
  },
  {
    id: 'number-champion',
    name_zh: '数数冠军',
    name_en: 'Number Champion',
    description_zh: '学完1-10的数字',
    description_en: 'Learn numbers 1-10',
    emoji: '🏆',
    icon: '🔢',
    unlockCondition: 'numbers_10',
    color: '#FFD93D',
    rarity: 'common',
  },
  {
    id: 'chinese-scholar',
    name_zh: '汉字小学者',
    name_en: 'Chinese Scholar',
    description_zh: '学完8个基础汉字',
    description_en: 'Learn 8 Chinese characters',
    emoji: '📚',
    icon: '字',
    unlockCondition: 'characters_8',
    color: '#C77DFF',
    rarity: 'rare',
  },
  {
    id: 'animal-whisperer',
    name_zh: '动物小卫士',
    name_en: 'Animal Whisperer',
    description_zh: '认识8种动物',
    description_en: 'Know 8 animals',
    emoji: '🐾',
    icon: '🦁',
    unlockCondition: 'animals_8',
    color: '#6BCB77',
    rarity: 'common',
  },
  {
    id: 'song-singer',
    name_zh: '小小歌手',
    name_en: 'Little Singer',
    description_zh: '学会4首儿歌',
    description_en: 'Learn 4 songs',
    emoji: '🎤',
    icon: '🎵',
    unlockCondition: 'songs_4',
    color: '#FF9A3C',
    rarity: 'rare',
  },
  {
    id: 'rhythm-dancer',
    name_zh: '节奏舞者',
    name_en: 'Rhythm Dancer',
    description_zh: '完成所有节奏游戏',
    description_en: 'Complete all rhythm games',
    emoji: '💃',
    icon: '🥁',
    unlockCondition: 'rhythms_all',
    color: '#FF6B6B',
    rarity: 'epic',
  },
  {
    id: 'super-learner',
    name_zh: '超级学霸',
    name_en: 'Super Learner',
    description_zh: '获得50个星星',
    description_en: 'Earn 50 stars',
    emoji: '⭐',
    icon: '🚀',
    unlockCondition: 'stars_50',
    color: '#FFD93D',
    rarity: 'legendary',
  },
];

/**
 * 检查是否解锁成就
 * @param condition 解锁条件
 * @param stats 学习统计数据
 * @returns 是否解锁
 */
export function checkAchievementUnlock(
  condition: string,
  stats: Record<string, number>
): boolean {
  const [type, target] = condition.split('_');
  const targetNum = parseInt(target);

  switch (type) {
    case 'colors':
      return (stats['colors_completed'] || 0) >= targetNum;
    case 'shapes':
      return (stats['shapes_completed'] || 0) >= targetNum;
    case 'numbers':
      return (stats['numbers_completed'] || 0) >= targetNum;
    case 'characters':
      return (stats['characters_completed'] || 0) >= targetNum;
    case 'animals':
      return (stats['animals_completed'] || 0) >= targetNum;
    case 'songs':
      return (stats['songs_completed'] || 0) >= targetNum;
    case 'rhythms':
      return (stats['rhythms_completed'] || 0) >= (stats['rhythms_total'] || 0);
    case 'stars':
      return (stats['total_stars'] || 0) >= targetNum;
    default:
      return false;
  }
}

/**
 * 获取成就进度
 * @param achievement 成就对象
 * @param stats 学习统计数据
 * @returns 进度百分比 (0-100)
 */
export function getAchievementProgress(
  achievement: Achievement,
  stats: Record<string, number>
): number {
  const [type, target] = achievement.unlockCondition.split('_');
  const targetNum = parseInt(target);

  switch (type) {
    case 'colors':
      return Math.min(100, ((stats['colors_completed'] || 0) / targetNum) * 100);
    case 'shapes':
      return Math.min(100, ((stats['shapes_completed'] || 0) / targetNum) * 100);
    case 'numbers':
      return Math.min(100, ((stats['numbers_completed'] || 0) / targetNum) * 100);
    case 'characters':
      return Math.min(100, ((stats['characters_completed'] || 0) / targetNum) * 100);
    case 'animals':
      return Math.min(100, ((stats['animals_completed'] || 0) / targetNum) * 100);
    case 'songs':
      return Math.min(100, ((stats['songs_completed'] || 0) / targetNum) * 100);
    case 'rhythms':
      const total = stats['rhythms_total'] || 4;
      return Math.min(100, ((stats['rhythms_completed'] || 0) / total) * 100);
    case 'stars':
      return Math.min(100, ((stats['total_stars'] || 0) / targetNum) * 100);
    default:
      return 0;
  }
}

/**
 * 获取所有已解锁的成就
 */
export function getUnlockedAchievements(achievements: AchievementProgress[]): Achievement[] {
  const unlockedIds = achievements.filter((a) => a.unlocked).map((a) => a.id);
  return ACHIEVEMENTS.filter((a) => unlockedIds.includes(a.id));
}

/**
 * 获取成就的稀有度等级
 */
export function getRarityLabel(rarity: string): string {
  const labels: Record<string, string> = {
    common: '普通',
    rare: '稀有',
    epic: '史诗',
    legendary: '传奇',
  };
  return labels[rarity] || '未知';
}

/**
 * 获取稀有度颜色
 */
export function getRarityColor(rarity: string): string {
  const colors: Record<string, string> = {
    common: '#95A5A6',
    rare: '#3498DB',
    epic: '#9B59B6',
    legendary: '#F39C12',
  };
  return colors[rarity] || '#95A5A6';
}
