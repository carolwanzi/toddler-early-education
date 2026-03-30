// ============================================================
// content.ts — 全部教学数据
// 设计风格: 日式水彩插画清新风
// ============================================================

// ============================================================
// 接口定义
// ============================================================
export interface ColorItem {
  id: string;
  zh: string;
  en: string;
  hex: string;
  emoji: string;
}

export interface ShapeItem {
  id: string;
  zh: string;
  en: string;
  emoji: string;
  sides?: number;
}

export interface CharacterItem {
  id: string;
  char: string;
  pinyin: string;
  meaning: string;
  emoji: string;
}

export interface NumberItem {
  id: number;
  zh: string;
  en: string;
  emoji: string;
  fingers: string;
}

export interface AnimalItem {
  id: string;
  zh: string;
  en: string;
  emoji: string;
  sound_zh: string;
  sound_en: string;
  habitat: string;
}

export interface FoodItem {
  id: string;
  zh: string;
  en: string;
  emoji: string;
  taste: string;
  color: string;
}

export interface VehicleItem {
  id: string;
  zh: string;
  en: string;
  emoji: string;
  sound: string;
}

export interface SongItem {
  id: string;
  title_zh: string;
  title_en: string;
  emoji: string;
  tempo: string;
  lyrics_zh: string[];
  lyrics_en: string[];
  actions: string[];
}

export interface RhythmItem {
  id: string;
  name_zh: string;
  name_en: string;
  pattern: string[];
  emoji: string;
  bpm: number;
}

// ============================================================
// 颜色数据
// ============================================================
export const colors: ColorItem[] = [
  { id: 'red', zh: '红色', en: 'Red', hex: '#FF6B6B', emoji: '🔴' },
  { id: 'orange', zh: '橙色', en: 'Orange', hex: '#FF9A3C', emoji: '🟠' },
  { id: 'yellow', zh: '黄色', en: 'Yellow', hex: '#FFD93D', emoji: '🟡' },
  { id: 'green', zh: '绿色', en: 'Green', hex: '#6BCB77', emoji: '🟢' },
  { id: 'blue', zh: '蓝色', en: 'Blue', hex: '#6BCFFF', emoji: '🔵' },
  { id: 'purple', zh: '紫色', en: 'Purple', hex: '#C77DFF', emoji: '🟣' },
  { id: 'pink', zh: '粉色', en: 'Pink', hex: '#FF9CB5', emoji: '💗' },
  { id: 'brown', zh: '棕色', en: 'Brown', hex: '#B07D62', emoji: '🟤' },
];

// ============================================================
// 形状数据
// ============================================================
export const shapes: ShapeItem[] = [
  { id: 'circle', zh: '圆形', en: 'Circle', emoji: '⭕', sides: 0 },
  { id: 'square', zh: '正方形', en: 'Square', emoji: '⬜', sides: 4 },
  { id: 'triangle', zh: '三角形', en: 'Triangle', emoji: '🔺', sides: 3 },
  { id: 'rectangle', zh: '长方形', en: 'Rectangle', emoji: '🟦', sides: 4 },
  { id: 'star', zh: '星形', en: 'Star', emoji: '⭐', sides: 5 },
  { id: 'heart', zh: '心形', en: 'Heart', emoji: '❤️' },
];

// ============================================================
// 汉字数据
// ============================================================
export const characters: CharacterItem[] = [
  { id: 'ma', char: '妈', pinyin: 'mā', meaning: '妈妈', emoji: '👩' },
  { id: 'ba', char: '爸', pinyin: 'bà', meaning: '爸爸', emoji: '👨' },
  { id: 'wo', char: '我', pinyin: 'wǒ', meaning: '自己', emoji: '🙋' },
  { id: 'ni', char: '你', pinyin: 'nǐ', meaning: '你', emoji: '👉' },
  { id: 'da', char: '大', pinyin: 'dà', meaning: '大的', emoji: '📏' },
  { id: 'xiao', char: '小', pinyin: 'xiǎo', meaning: '小的', emoji: '👌' },
  { id: 'hao', char: '好', pinyin: 'hǎo', meaning: '好的', emoji: '👍' },
  { id: 'jia', char: '家', pinyin: 'jiā', meaning: '家', emoji: '🏠' },
];

// ============================================================
// 数字数据
// ============================================================
export const numbers: NumberItem[] = [
  { id: 1, zh: '一', en: 'One', emoji: '1️⃣', fingers: '☝️' },
  { id: 2, zh: '二', en: 'Two', emoji: '2️⃣', fingers: '✌️' },
  { id: 3, zh: '三', en: 'Three', emoji: '3️⃣', fingers: '🤟' },
  { id: 4, zh: '四', en: 'Four', emoji: '4️⃣', fingers: '🖐️' },
  { id: 5, zh: '五', en: 'Five', emoji: '5️⃣', fingers: '🖐️' },
  { id: 6, zh: '六', en: 'Six', emoji: '6️⃣', fingers: '🤙' },
  { id: 7, zh: '七', en: 'Seven', emoji: '7️⃣', fingers: '🤞' },
  { id: 8, zh: '八', en: 'Eight', emoji: '8️⃣', fingers: '🤘' },
  { id: 9, zh: '九', en: 'Nine', emoji: '9️⃣', fingers: '👌' },
  { id: 10, zh: '十', en: 'Ten', emoji: '🔟', fingers: '👐' },
];

// ============================================================
// 动物数据
// ============================================================
export const animals: AnimalItem[] = [
  { id: 'cat', zh: '猫咪', en: 'Cat', emoji: '🐱', sound_zh: '喵~', sound_en: 'Meow', habitat: '家' },
  { id: 'dog', zh: '小狗', en: 'Dog', emoji: '🐶', sound_zh: '汪!', sound_en: 'Woof', habitat: '家' },
  { id: 'rabbit', zh: '兔子', en: 'Rabbit', emoji: '🐰', sound_zh: '吱~', sound_en: 'Squeak', habitat: '草地' },
  { id: 'duck', zh: '鸭子', en: 'Duck', emoji: '🦆', sound_zh: '嘎嘎', sound_en: 'Quack', habitat: '池塘' },
  { id: 'elephant', zh: '大象', en: 'Elephant', emoji: '🐘', sound_zh: '嗷~', sound_en: 'Trumpet', habitat: '草原' },
  { id: 'lion', zh: '狮子', en: 'Lion', emoji: '🦁', sound_zh: '吼!', sound_en: 'Roar', habitat: '草原' },
  { id: 'panda', zh: '熊猫', en: 'Panda', emoji: '🐼', sound_zh: '嗯~', sound_en: 'Bleat', habitat: '竹林' },
  { id: 'penguin', zh: '企鹅', en: 'Penguin', emoji: '🐧', sound_zh: '嘎~', sound_en: 'Honk', habitat: '冰川' },
];

// ============================================================
// 食物数据
// ============================================================
export const foods: FoodItem[] = [
  { id: 'apple', zh: '苹果', en: 'Apple', emoji: '🍎', taste: '甜甜的', color: '红色' },
  { id: 'banana', zh: '香蕉', en: 'Banana', emoji: '🍌', taste: '软软甜甜', color: '黄色' },
  { id: 'watermelon', zh: '西瓜', en: 'Watermelon', emoji: '🍉', taste: '甜甜的', color: '绿色' },
  { id: 'grape', zh: '葡萄', en: 'Grape', emoji: '🍇', taste: '酸酸甜甜', color: '紫色' },
  { id: 'bread', zh: '面包', en: 'Bread', emoji: '🍞', taste: '软软的', color: '棕色' },
  { id: 'milk', zh: '牛奶', en: 'Milk', emoji: '🥛', taste: '香香的', color: '白色' },
  { id: 'rice', zh: '米饭', en: 'Rice', emoji: '🍚', taste: '香香的', color: '白色' },
  { id: 'egg', zh: '鸡蛋', en: 'Egg', emoji: '🥚', taste: '香香的', color: '白色' },
];

// ============================================================
// 交通工具数据
// ============================================================
export const vehicles: VehicleItem[] = [
  { id: 'car', zh: '汽车', en: 'Car', emoji: '🚗', sound: '嘀嘀~' },
  { id: 'bus', zh: '公交车', en: 'Bus', emoji: '🚌', sound: '嘟嘟~' },
  { id: 'train', zh: '火车', en: 'Train', emoji: '🚂', sound: '呜呜~' },
  { id: 'airplane', zh: '飞机', en: 'Airplane', emoji: '✈️', sound: '嗖~' },
  { id: 'bicycle', zh: '自行车', en: 'Bicycle', emoji: '🚲', sound: '铃铃~' },
  { id: 'boat', zh: '小船', en: 'Boat', emoji: '⛵', sound: '呜~' },
];

// ============================================================
// 儿歌数据
// ============================================================
export const songs: SongItem[] = [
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
