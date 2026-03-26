// ============================================================
// content.ts — 所有课程内容数据
// ============================================================

// ============================================================
// 颜色数据
// ============================================================
export interface ColorItem {
  id: string;
  zh: string;
  en: string;
  hex: string;
  example_zh: string;
  example_en: string;
}

export const colors: ColorItem[] = [
  { id: 'red', zh: '红色', en: 'Red', hex: '#FF6B6B', example_zh: '苹果是红色的 🍎', example_en: 'Apple is red' },
  { id: 'blue', zh: '蓝色', en: 'Blue', hex: '#6BCFFF', example_zh: '天空是蓝色的 🌤️', example_en: 'Sky is blue' },
  { id: 'yellow', zh: '黄色', en: 'Yellow', hex: '#FFD93D', example_zh: '香蕉是黄色的 🍌', example_en: 'Banana is yellow' },
  { id: 'green', zh: '绿色', en: 'Green', hex: '#6BCB77', example_zh: '树叶是绿色的 🍃', example_en: 'Leaves are green' },
  { id: 'orange', zh: '橙色', en: 'Orange', hex: '#FF9A3C', example_zh: '橙子是橙色的 🍊', example_en: 'Orange is orange' },
  { id: 'purple', zh: '紫色', en: 'Purple', hex: '#C77DFF', example_zh: '葡萄是紫色的 🍇', example_en: 'Grapes are purple' },
  { id: 'pink', zh: '粉色', en: 'Pink', hex: '#FF8FAB', example_zh: '花朵是粉色的 🌸', example_en: 'Flowers are pink' },
  { id: 'white', zh: '白色', en: 'White', hex: '#FFFFFF', example_zh: '云朵是白色的 ☁️', example_en: 'Clouds are white' },
];

// ============================================================
// 形状数据
// ============================================================
export interface ShapeItem {
  id: string;
  zh: string;
  en: string;
  example_zh: string;
  example_en: string;
}

export const shapes: ShapeItem[] = [
  { id: 'circle', zh: '圆形', en: 'Circle', example_zh: '太阳是圆形的 ☀️', example_en: 'Sun is a circle' },
  { id: 'square', zh: '正方形', en: 'Square', example_zh: '窗户是正方形的 🪟', example_en: 'Window is a square' },
  { id: 'triangle', zh: '三角形', en: 'Triangle', example_zh: '屋顶是三角形的 🏠', example_en: 'Roof is a triangle' },
  { id: 'rectangle', zh: '长方形', en: 'Rectangle', example_zh: '门是长方形的 🚪', example_en: 'Door is a rectangle' },
  { id: 'star', zh: '星形', en: 'Star', example_zh: '星星是星形的 ⭐', example_en: 'Star shape' },
  { id: 'heart', zh: '心形', en: 'Heart', example_zh: '爱心是心形的 ❤️', example_en: 'Heart shape' },
];

// ============================================================
// 汉字启蒙数据
// ============================================================
export interface CharacterItem {
  zh: string;
  pinyin: string;
  en: string;
  emoji: string;
  example_zh: string;
  example_en: string;
  stroke_count: number;
}

export const characters: CharacterItem[] = [
  { zh: '人', pinyin: 'rén', en: 'Person', emoji: '🧑', example_zh: '我是一个人', example_en: 'I am a person', stroke_count: 2 },
  { zh: '大', pinyin: 'dà', en: 'Big', emoji: '🐘', example_zh: '大象很大', example_en: 'Elephant is big', stroke_count: 3 },
  { zh: '小', pinyin: 'xiǎo', en: 'Small', emoji: '🐜', example_zh: '蚂蚁很小', example_en: 'Ant is small', stroke_count: 3 },
  { zh: '山', pinyin: 'shān', en: 'Mountain', emoji: '⛰️', example_zh: '山很高', example_en: 'Mountain is tall', stroke_count: 3 },
  { zh: '水', pinyin: 'shuǐ', en: 'Water', emoji: '💧', example_zh: '喝水很重要', example_en: 'Drinking water is important', stroke_count: 4 },
  { zh: '火', pinyin: 'huǒ', en: 'Fire', emoji: '🔥', example_zh: '火很热', example_en: 'Fire is hot', stroke_count: 4 },
  { zh: '日', pinyin: 'rì', en: 'Sun/Day', emoji: '☀️', example_zh: '太阳出来了', example_en: 'The sun is out', stroke_count: 4 },
  { zh: '月', pinyin: 'yuè', en: 'Moon', emoji: '🌙', example_zh: '月亮弯弯', example_en: 'The moon is curved', stroke_count: 4 },
  { zh: '口', pinyin: 'kǒu', en: 'Mouth', emoji: '👄', example_zh: '张开嘴巴', example_en: 'Open your mouth', stroke_count: 3 },
  { zh: '手', pinyin: 'shǒu', en: 'Hand', emoji: '🤲', example_zh: '拍拍手', example_en: 'Clap your hands', stroke_count: 4 },
];

// ============================================================
// 数字数据 (1-10)
// ============================================================
export interface NumberItem {
  id: number;
  zh: string;
  en: string;
  items: string[];
}

export const numbers: NumberItem[] = [
  { id: 1, zh: '一', en: 'One', items: ['⭐'] },
  { id: 2, zh: '二', en: 'Two', items: ['⭐', '⭐'] },
  { id: 3, zh: '三', en: 'Three', items: ['⭐', '⭐', '⭐'] },
  { id: 4, zh: '四', en: 'Four', items: ['⭐', '⭐', '⭐', '⭐'] },
  { id: 5, zh: '五', en: 'Five', items: ['⭐', '⭐', '⭐', '⭐', '⭐'] },
  { id: 6, zh: '六', en: 'Six', items: ['⭐', '⭐', '⭐', '⭐', '⭐', '⭐'] },
  { id: 7, zh: '七', en: 'Seven', items: ['⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐'] },
  { id: 8, zh: '八', en: 'Eight', items: ['⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐'] },
  { id: 9, zh: '九', en: 'Nine', items: ['⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐'] },
  { id: 10, zh: '十', en: 'Ten', items: ['⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '⭐'] },
];

// ============================================================
// 动物数据
// ============================================================
export interface AnimalItem {
  id: string;
  zh: string;
  en: string;
  emoji: string;
  sound_zh: string;
  sound_en: string;
  fun_fact_zh: string;
}

export const animals: AnimalItem[] = [
  { id: 'cat', zh: '猫', en: 'Cat', emoji: '🐱', sound_zh: '喵喵', sound_en: 'Meow', fun_fact_zh: '猫咪喜欢抓老鼠' },
  { id: 'dog', zh: '狗', en: 'Dog', emoji: '🐶', sound_zh: '汪汪', sound_en: 'Woof', fun_fact_zh: '狗狗是人类的好朋友' },
  { id: 'cow', zh: '牛', en: 'Cow', emoji: '🐮', sound_zh: '哞哞', sound_en: 'Moo', fun_fact_zh: '牛给我们提供牛奶' },
  { id: 'duck', zh: '鸭', en: 'Duck', emoji: '🦆', sound_zh: '嘎嘎', sound_en: 'Quack', fun_fact_zh: '鸭子喜欢在水里游泳' },
  { id: 'bird', zh: '鸟', en: 'Bird', emoji: '🐦', sound_zh: '叽叽', sound_en: 'Tweet', fun_fact_zh: '鸟儿在天上飞' },
  { id: 'pig', zh: '猪', en: 'Pig', emoji: '🐷', sound_zh: '哼哼', sound_en: 'Oink', fun_fact_zh: '小猪爱在泥里打滚' },
  { id: 'frog', zh: '青蛙', en: 'Frog', emoji: '🐸', sound_zh: '呱呱', sound_en: 'Ribbit', fun_fact_zh: '青蛙会捉害虫' },
  { id: 'lion', zh: '狮子', en: 'Lion', emoji: '🦁', sound_zh: '吼吼', sound_en: 'Roar', fun_fact_zh: '狮子是草原之王' },
];

// ============================================================
// 食物数据
// ============================================================
export interface FoodItem {
  id: string;
  zh: string;
  en: string;
  emoji: string;
  color_zh: string;
  color_en: string;
  taste_zh: string;
}

export const foods: FoodItem[] = [
  { id: 'apple', zh: '苹果', en: 'Apple', emoji: '🍎', color_zh: '红色', color_en: 'Red', taste_zh: '甜甜的，脆脆的' },
  { id: 'banana', zh: '香蕉', en: 'Banana', emoji: '🍌', color_zh: '黄色', color_en: 'Yellow', taste_zh: '软软的，甜甜的' },
  { id: 'watermelon', zh: '西瓜', en: 'Watermelon', emoji: '🍉', color_zh: '绿色', color_en: 'Green', taste_zh: '甜甜的，多汁的' },
  { id: 'grape', zh: '葡萄', en: 'Grape', emoji: '🍇', color_zh: '紫色', color_en: 'Purple', taste_zh: '酸酸甜甜的' },
  { id: 'carrot', zh: '胡萝卜', en: 'Carrot', emoji: '🥕', color_zh: '橙色', color_en: 'Orange', taste_zh: '脆脆的，甜甜的' },
  { id: 'rice', zh: '米饭', en: 'Rice', emoji: '🍚', color_zh: '白色', color_en: 'White', taste_zh: '软软的，香香的' },
  { id: 'bread', zh: '面包', en: 'Bread', emoji: '🍞', color_zh: '棕色', color_en: 'Brown', taste_zh: '松软的，香香的' },
  { id: 'milk', zh: '牛奶', en: 'Milk', emoji: '🥛', color_zh: '白色', color_en: 'White', taste_zh: '香香的，甜甜的' },
];

// ============================================================
// 交通工具数据
// ============================================================
export interface VehicleItem {
  id: string;
  zh: string;
  en: string;
  emoji: string;
  sound_zh: string;
  sound_en: string;
  use_zh: string;
}

export const vehicles: VehicleItem[] = [
  { id: 'car', zh: '汽车', en: 'Car', emoji: '🚗', sound_zh: '嘟嘟', sound_en: 'Beep', use_zh: '汽车在马路上跑' },
  { id: 'bus', zh: '公交车', en: 'Bus', emoji: '🚌', sound_zh: '嘀嘀', sound_en: 'Honk', use_zh: '公交车送大家上班' },
  { id: 'train', zh: '火车', en: 'Train', emoji: '🚂', sound_zh: '呜呜', sound_en: 'Choo choo', use_zh: '火车在铁轨上跑' },
  { id: 'airplane', zh: '飞机', en: 'Airplane', emoji: '✈️', sound_zh: '嗡嗡', sound_en: 'Zoom', use_zh: '飞机在天上飞' },
  { id: 'boat', zh: '船', en: 'Boat', emoji: '🚢', sound_zh: '呜呜', sound_en: 'Toot', use_zh: '船在水上走' },
  { id: 'bicycle', zh: '自行车', en: 'Bicycle', emoji: '🚲', sound_zh: '铃铃', sound_en: 'Ring ring', use_zh: '自行车用脚踩' },
];

// ============================================================
// 儿歌数据
// ============================================================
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
    title_en: "If You're Happy",
    emoji: '😊',
    tempo: 'medium',
    lyrics_zh: ['如果感到幸福你就拍拍手，', '如果感到幸福你就拍拍手，', '如果感到幸福，大家一起做，', '如果感到幸福你就拍拍手！'],
    lyrics_en: ["If you're happy and you know it, clap your hands!", "If you're happy and you know it, clap your hands!", "If you're happy and you know it,", "Then your face will surely show it,", "If you're happy and you know it, clap your hands!"],
    actions: ['拍手两下', '拍手两下', '跺脚', '摸脸', '拍手两下'],
  },
];

// ============================================================
// 节奏律动数据
// ============================================================
export interface RhythmItem {
  id: string;
  name_zh: string;
  name_en: string;
  pattern: string[];
  emoji: string;
  bpm: number;
}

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
