  {
    id: 'twinkle',
    title_zh: '小星星',
    title_en: 'Twinkle Little Star',
    emoji: '⭐',
    tempo: 'slow',
    lyrics_zh: ['一闪一闪亮晶晶，', '满天都是小星星，', '挂在天上放光明，', '好像许多小眼睛。'],
    lyrics_en: ['Twinkle, twinkle, little star,', 'How I wonder what you are!', 'Up above the world so high,', 'Like a diamond in the sky.'],
    actions: ['双手张开闪烁', '手指指向天空', '双臂张开', '双手比眼睛'],
  },
  {
    id: 'wheels',
    title_zh: '车轮转呀转',
    title_en: 'Wheels on the Bus',
    emoji: '🚌',
    tempo: 'medium',
    lyrics_zh: ['车轮转呀转，', '转啊转啊转，', '转啊转啊转，', '转遍大街小巷。'],
    lyrics_en: ['The wheels on the bus go round and round,', 'Round and round, round and round,', 'The wheels on the bus go round and round,', 'All through the town!'],
    actions: ['双手画圆圈', '继续画圆圈', '继续画圆圈', '双手展开'],
  },
  {
    id: 'head_shoulders',
    title_zh: '头肩膀膝盖脚',
    title_en: 'Head, Shoulders, Knees and Toes',
    emoji: '🧒',
    tempo: 'fast',
    lyrics_zh: ['头，肩膀，膝盖，脚，', '膝盖，脚，', '头，肩膀，膝盖，脚，', '眼睛，耳朵，嘴巴，鼻子！'],
    lyrics_en: ['Head, shoulders, knees and toes,', 'Knees and toes!', 'Head, shoulders, knees and toes,', 'Eyes and ears and mouth and nose!'],
    actions: ['摸头→肩膀→膝盖→脚', '摸膝盖→脚', '摸头→肩膀→膝盖→脚', '摸眼睛→耳朵→嘴巴→鼻子'],
  },
  {
    id: 'if_happy',
    title_zh: '如果感到幸福',
    title_en: 'If You\'re Happy',
    emoji: '😊',
    tempo: 'medium',
    lyrics_zh: ['如果感到幸福你就拍拍手，', '如果感到幸福你就拍拍手，', '如果感到幸福，大家一起做，', '如果感到幸福你就拍拍手！'],
    lyrics_en: ['If you\'re happy and you know it, clap your hands!', 'If you\'re happy and you know it, clap your hands!', 'If you\'re happy and you know it,', 'Then your face will surely show it,', 'If you\'re happy and you know it, clap your hands!'],
    actions: ['拍手两下', '拍手两下', '跺脚', '摸脸', '拍手两下'],
  },
];

// ============================================================
// 节奏律动数据
// ============================================================
export const rhythms: RhythmItem[] = [
  { id: 'clap', name_zh: '拍手节奏', name_en: 'Clap Rhythm', pattern: ['👏', '👏', '⏸️', '👏'], emoji: '👏', bpm: 60 },
  { id: 'stomp', name_zh: '跺脚节奏', name_en: 'Stomp Rhythm', pattern: ['🦶', '⏸️', '🦶', '🦶'], emoji: '🦶', bpm: 60 },
  { id: 'tap', name_zh: '敲击节奏', name_en: 'Tap Rhythm', pattern: ['🥁', '🥁', '🥁', '⏸️'], emoji: '🥁', bpm: 80 },
  { id: 'mixed', name_zh: '混合节奏', name_en: 'Mixed Rhythm', pattern: ['👏', '🦶', '👏', '🦶'], emoji: '🎵', bpm: 70 },
];

// ============================================================
// 字母数据 (A-Z 基础)
// ============================================================
export const alphabet = [
  { letter: 'A', zh: '啊', word_en: 'Apple', word_zh: '苹果', emoji: '🍎' },
  { letter: 'B', zh: '哔', word_en: 'Bear', word_zh: '熊', emoji: '🐻' },
  { letter: 'C', zh: '西', word_en: 'Cat', word_zh: '猫', emoji: '🐱' },
  { letter: 'D', zh: '滴', word_en: 'Dog', word_zh: '狗', emoji: '🐶' },
  { letter: 'E', zh: '诶', word_en: 'Elephant', word_zh: '大象', emoji: '🐘' },
  { letter: 'F', zh: '艾夫', word_en: 'Fish', word_zh: '鱼', emoji: '🐟' },
  { letter: 'G', zh: '吉', word_en: 'Giraffe', word_zh: '长颈鹿', emoji: '🦒' },
  { letter: 'H', zh: '艾奇', word_en: 'Hat', word_zh: '帽子', emoji: '🎩' },
  { letter: 'I', zh: '爱', word_en: 'Ice cream', word_zh: '冰淇淋', emoji: '🍦' },
  { letter: 'J', zh: '杰', word_en: 'Juice', word_zh: '果汁', emoji: '🥤' },
  { letter: 'K', zh: '凯', word_en: 'Kite', word_zh: '风筝', emoji: '🪁' },
  { letter: 'L', zh: '艾尔', word_en: 'Lion', word_zh: '狮子', emoji: '🦁' },
  { letter: 'M', zh: '艾姆', word_en: 'Moon', word_zh: '月亮', emoji: '🌙' },
  { letter: 'N', zh: '恩', word_en: 'Nest', word_zh: '鸟巢', emoji: '🪺' },
  { letter: 'O', zh: '哦', word_en: 'Orange', word_zh: '橙子', emoji: '🍊' },
  { letter: 'P', zh: '批', word_en: 'Panda', word_zh: '熊猫', emoji: '🐼' },
  { letter: 'Q', zh: '扣', word_en: 'Queen', word_zh: '女王', emoji: '👑' },
  { letter: 'R', zh: '啊尔', word_en: 'Rainbow', word_zh: '彩虹', emoji: '🌈' },
  { letter: 'S', zh: '艾斯', word_en: 'Star', word_zh: '星星', emoji: '⭐' },
  { letter: 'T', zh: '提', word_en: 'Tiger', word_zh: '老虎', emoji: '🐯' },
  { letter: 'U', zh: '优', word_en: 'Umbrella', word_zh: '雨伞', emoji: '☂️' },
  { letter: 'V', zh: '维', word_en: 'Violin', word_zh: '小提琴', emoji: '🎻' },
  { letter: 'W', zh: '大不留', word_en: 'Whale', word_zh: '鲸鱼', emoji: '🐋' },
  { letter: 'X', zh: '艾克斯', word_en: 'Xylophone', word_zh: '木琴', emoji: '🎵' },
  { letter: 'Y', zh: '歪', word_en: 'Yak', word_zh: '牦牛', emoji: '🐃' },
  { letter: 'Z', zh: '贼得', word_en: 'Zebra', word_zh: '斑马', emoji: '🦓' },
];

// ============================================================
// 模块配置
// ============================================================
export interface ModuleConfig {
  id: string;
  zh: string;
  en: string;
  description_zh: string;
  description_en: string;
  emoji: string;
  mascot: string;
  mascot_name: string;
  color: string;
  bg_color: string;
  image_url: string;
  route: string;
  lessons: number;
  age: string;
}

export const modules: ModuleConfig[] = [
  {
    id: 'colors-shapes',
    zh: '认知启蒙',
    en: 'Colors & Shapes',
    description_zh: '认识颜色、形状和汉字字母',
    description_en: 'Learn colors, shapes & letters',
    emoji: '🎨',
    mascot: '🐻',
    mascot_name: 'Beary 小熊',
    color: '#6BCFFF',
    bg_color: '#EBF8FF',
    image_url: 'https://d2xsxph8kpxj0f.cloudfront.net/309915135634342277/KJ84yzxw4zngwpBj9v7XJJ/module-colors-e5HLwkj9bT2MseGxAavJ42.webp',
    route: '/colors-shapes',
    lessons: 4,
    age: '2-4岁',
  },
  {
    id: 'numbers',
    zh: '数字世界',
    en: 'Numbers & Counting',
    description_zh: '认识数字，学会数数1到10',
    description_en: 'Learn numbers and count to 10',
    emoji: '🔢',
    mascot: '🐥',
    mascot_name: 'Ducky 小鸭',
    color: '#FFD93D',
    bg_color: '#FFFBEB',
    image_url: 'https://d2xsxph8kpxj0f.cloudfront.net/309915135634342277/KJ84yzxw4zngwpBj9v7XJJ/module-numbers-CNRaP78ZVpPdvBahZbDUbM.webp',
    route: '/numbers',
    lessons: 3,
    age: '2-4岁',
  },
  {
    id: 'words-songs',
    zh: '语言花园',
    en: 'Words & Songs',
    description_zh: '学唱儿歌，认识常用词汇',
    description_en: 'Sing songs and learn vocabulary',
    emoji: '🎵',
    mascot: '🐰',
    mascot_name: 'Bunny 小兔',
    color: '#C77DFF',
    bg_color: '#F5F0FF',
    image_url: 'https://d2xsxph8kpxj0f.cloudfront.net/309915135634342277/KJ84yzxw4zngwpBj9v7XJJ/module-words-GLGSQHqvQRzhfanQBXZv2g.webp',
    route: '/words-songs',
    lessons: 4,
    age: '2-4岁',
  },
  {
    id: 'nature',
    zh: '自然探索',
    en: 'Animals & Nature',
    description_zh: '认识动物、食物和交通工具',
    description_en: 'Discover animals, food & vehicles',
    emoji: '🌿',
    mascot: '🦌',
    mascot_name: 'Deery 小鹿',
    color: '#6BCB77',
    bg_color: '#F0FFF4',
    image_url: 'https://d2xsxph8kpxj0f.cloudfront.net/309915135634342277/KJ84yzxw4zngwpBj9v7XJJ/module-nature-eo7PoyzscGVzeFkNQ6dTqk.webp',
    route: '/nature',
    lessons: 3,
    age: '2-4岁',
  },
  {
    id: 'music',
    zh: '音乐律动',
    en: 'Music & Rhythm',
    description_zh: '感受节奏，跟着音乐动起来',
    description_en: 'Feel the beat and move to music',
    emoji: '🎶',
    mascot: '🐱',
    mascot_name: 'Kitty 小猫',
    color: '#FF9A3C',
    bg_color: '#FFF7ED',
    image_url: 'https://d2xsxph8kpxj0f.cloudfront.net/309915135634342277/KJ84yzxw4zngwpBj9v7XJJ/module-music-o3FF8MhmxtRtXds8CymbzJ.webp',
    route: '/music',
    lessons: 3,
    age: '2-4岁',
  },
];
