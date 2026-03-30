// ============================================================
// Daily Curriculum - 每日课程推荐系统
// 根据宝宝的学习进度智能推荐10-15分钟的混合课程
// ============================================================

export interface LessonItem {
  id: string;
  module: string;
  title_zh: string;
  title_en: string;
  duration: number; // 分钟
  emoji: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface DailyPlan {
  date: string;
  lessons: LessonItem[];
  totalDuration: number;
  theme: string;
  motivationTip: string;
}

// 课程库
const LESSON_LIBRARY: LessonItem[] = [
  // 认知启蒙课程
  {
    id: 'colors-basic',
    module: 'colors-shapes',
    title_zh: '认识颜色',
    title_en: 'Learn Colors',
    duration: 3,
    emoji: '🎨',
    description: '认识8种基础颜色',
    difficulty: 'easy',
  },
  {
    id: 'shapes-basic',
    module: 'colors-shapes',
    title_zh: '认识形状',
    title_en: 'Learn Shapes',
    duration: 3,
    emoji: '🔷',
    description: '认识6种基础形状',
    difficulty: 'easy',
  },
  {
    id: 'chinese-chars',
    module: 'colors-shapes',
    title_zh: '学习汉字',
    title_en: 'Learn Chinese',
    duration: 4,
    emoji: '字',
    description: '学习8个基础汉字',
    difficulty: 'medium',
  },
  {
    id: 'alphabet-abc',
    module: 'colors-shapes',
    title_zh: '学习字母',
    title_en: 'Learn ABC',
    duration: 4,
    emoji: '🔤',
    description: '学习26个英文字母',
    difficulty: 'medium',
  },

  // 数字世界课程
  {
    id: 'numbers-count',
    module: 'numbers',
    title_zh: '认识数字',
    title_en: 'Learn Numbers',
    duration: 3,
    emoji: '🔢',
    description: '认识1-10的数字',
    difficulty: 'easy',
  },
  {
    id: 'counting-game',
    module: 'numbers',
    title_zh: '数一数游戏',
    title_en: 'Counting Game',
    duration: 3,
    emoji: '✨',
    description: '通过星星学习数数',
    difficulty: 'easy',
  },
  {
    id: 'number-quiz',
    module: 'numbers',
    title_zh: '数字小测验',
    title_en: 'Number Quiz',
    duration: 4,
    emoji: '🎯',
    description: '检验数字学习成果',
    difficulty: 'medium',
  },

  // 语言花园课程
  {
    id: 'songs-twinkle',
    module: 'words-songs',
    title_zh: '唱小星星',
    title_en: 'Sing Twinkle Star',
    duration: 4,
    emoji: '⭐',
    description: '学唱经典儿歌',
    difficulty: 'easy',
  },
  {
    id: 'songs-wheels',
    module: 'words-songs',
    title_zh: '唱车轮转',
    title_en: 'Sing Wheels on Bus',
    duration: 4,
    emoji: '🚌',
    description: '学唱动作儿歌',
    difficulty: 'easy',
  },
  {
    id: 'vocabulary-body',
    module: 'words-songs',
    title_zh: '身体部位词汇',
    title_en: 'Body Parts',
    duration: 3,
    emoji: '🧒',
    description: '学习身体部位名称',
    difficulty: 'easy',
  },

  // 自然探索课程
  {
    id: 'animals-sounds',
    module: 'nature',
    title_zh: '认识动物',
    title_en: 'Learn Animals',
    duration: 4,
    emoji: '🐾',
    description: '认识8种动物和叫声',
    difficulty: 'easy',
  },
  {
    id: 'foods-taste',
    module: 'nature',
    title_zh: '认识食物',
    title_en: 'Learn Foods',
    duration: 3,
    emoji: '🍎',
    description: '认识8种常见食物',
    difficulty: 'easy',
  },
  {
    id: 'vehicles-transport',
    module: 'nature',
    title_zh: '认识交通工具',
    title_en: 'Learn Vehicles',
    duration: 3,
    emoji: '🚗',
    description: '认识6种交通工具',
    difficulty: 'easy',
  },

  // 音乐律动课程
  {
    id: 'rhythm-clap',
    module: 'music',
    title_zh: '拍手节奏',
    title_en: 'Clap Rhythm',
    duration: 3,
    emoji: '👏',
    description: '学习基础节奏',
    difficulty: 'easy',
  },
  {
    id: 'dance-moves',
    module: 'music',
    title_zh: '律动舞蹈',
    title_en: 'Dance Moves',
    duration: 4,
    emoji: '💃',
    description: '跟着音乐跳舞',
    difficulty: 'easy',
  },
  {
    id: 'finger-play',
    module: 'music',
    title_zh: '手指操',
    title_en: 'Finger Play',
    duration: 3,
    emoji: '🖐️',
    description: '手指灵活训练',
    difficulty: 'easy',
  },
];

/**
 * 根据学习进度生成每日课程
 * @param learningProgress 学习进度对象 (模块ID -> 完成数)
 * @returns 推荐的每日课程计划
 */
export function generateDailyPlan(learningProgress: Record<string, number>): DailyPlan {
  const today = new Date().toISOString().split('T')[0];
  const dayOfWeek = new Date().getDay();

  // 根据星期几选择主题
  const themes = [
    { theme: '彩虹色彩日', emoji: '🌈', modules: ['colors-shapes'] },
    { theme: '数字探险日', emoji: '🔢', modules: ['numbers'] },
    { theme: '语言魔法日', emoji: '🎵', modules: ['words-songs'] },
    { theme: '自然探索日', emoji: '🌿', modules: ['nature'] },
    { theme: '音乐律动日', emoji: '🎶', modules: ['music'] },
    { theme: '全面复习日', emoji: '⭐', modules: ['colors-shapes', 'numbers', 'words-songs', 'nature', 'music'] },
    { theme: '创意组合日', emoji: '✨', modules: ['colors-shapes', 'music'] },
  ];

  const todayTheme = themes[dayOfWeek];

  // 根据主题筛选课程
  let selectedLessons = LESSON_LIBRARY.filter((lesson) =>
    todayTheme.modules.includes(lesson.module)
  );

  // 根据学习进度排序 (优先推荐未完成或完成较少的课程)
  selectedLessons = selectedLessons.sort((a, b) => {
    const progressA = learningProgress[a.module] || 0;
    const progressB = learningProgress[b.module] || 0;
    return progressA - progressB;
  });

  // 选择课程以达到10-15分钟
  const lessons: LessonItem[] = [];
  let totalDuration = 0;
  const targetDuration = 12; // 目标12分钟

  for (const lesson of selectedLessons) {
    if (totalDuration + lesson.duration <= targetDuration + 3) {
      lessons.push(lesson);
      totalDuration += lesson.duration;
    }
    if (totalDuration >= targetDuration) break;
  }

  // 如果课程太少，补充其他课程
  if (lessons.length < 3) {
    for (const lesson of LESSON_LIBRARY) {
      if (!lessons.find((l) => l.id === lesson.id) && totalDuration + lesson.duration <= 18) {
        lessons.push(lesson);
        totalDuration += lesson.duration;
        if (lessons.length >= 4) break;
      }
    }
  }

  // 生成激励提示
  const motivationTips = [
    '🌟 今天要加油呦！宝宝会学到很多新东西！',
    '💪 每一次学习都让宝宝更聪明！开始吧！',
    '🎉 今天的课程很有趣，宝宝一定会喜欢！',
    '✨ 准备好了吗？我们开始探索吧！',
    '🚀 今天我们要一起完成这些有趣的活动！',
  ];

  const motivationTip = motivationTips[Math.floor(Math.random() * motivationTips.length)];

  return {
    date: today,
    lessons: lessons.slice(0, 5), // 最多5个课程
    totalDuration,
    theme: todayTheme.theme,
    motivationTip,
  };
}

/**
 * 获取课程详情
 */
export function getLessonById(lessonId: string): LessonItem | undefined {
  return LESSON_LIBRARY.find((lesson) => lesson.id === lessonId);
}

/**
 * 获取所有课程
 */
export function getAllLessons(): LessonItem[] {
  return LESSON_LIBRARY;
}

/**
 * 按模块获取课程
 */
export function getLessonsByModule(module: string): LessonItem[] {
  return LESSON_LIBRARY.filter((lesson) => lesson.module === module);
}
