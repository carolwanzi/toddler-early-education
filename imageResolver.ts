// ============================================================
// Image Resolver - 图片获取和降级方案
// 优先级: 自定义URL > Unsplash > Emoji
// ============================================================

// 常见汉字对应的Unsplash搜索词
const CHARACTER_IMAGE_MAP: Record<string, string> = {
  '妈': 'mother woman',
  '爸': 'father man',
  '宝': 'baby infant',
  '家': 'house home',
  '好': 'good smile happy',
  '大': 'big large elephant',
  '小': 'small tiny',
  '吃': 'eat food meal',
  '睡': 'sleep bed rest',
  '玩': 'play toy game',
  '猫': 'cat kitten',
  '狗': 'dog puppy',
  '鸟': 'bird',
  '鱼': 'fish',
  '树': 'tree',
  '花': 'flower',
  '水': 'water',
  '火': 'fire',
  '天': 'sky',
  '地': 'ground earth',
};

// 汉字对应的Emoji备用方案
const CHARACTER_EMOJI_MAP: Record<string, string> = {
  '妈': '👩',
  '爸': '👨',
  '宝': '👶',
  '家': '🏠',
  '好': '👍',
  '大': '📏',
  '小': '👌',
  '吃': '🍽️',
  '睡': '😴',
  '玩': '🎮',
  '猫': '🐱',
  '狗': '🐶',
  '鸟': '🐦',
  '鱼': '🐟',
  '树': '🌳',
  '花': '🌸',
  '水': '💧',
  '火': '🔥',
  '天': '☀️',
  '地': '🌍',
};

/**
 * 获取汉字的图片
 * 优先级: 自定义URL > Unsplash > Emoji
 */
export async function resolveCharacterImage(
  char: string,
  customUrl?: string,
  useEmoji: boolean = false
): Promise<{ url?: string; emoji?: string; type: 'url' | 'emoji' }> {
  // 1. 优先使用自定义URL
  if (customUrl) {
    return { url: customUrl, type: 'url' };
  }

  // 2. 如果禁用emoji，尝试从Unsplash获取
  if (!useEmoji) {
    const unsplashUrl = await fetchUnsplashImage(char);
    if (unsplashUrl) {
      return { url: unsplashUrl, type: 'url' };
    }
  }

  // 3. 降级到Emoji
  const emoji = CHARACTER_EMOJI_MAP[char] || '📖';
  return { emoji, type: 'emoji' };
}

/**
 * 从Unsplash获取图片（模拟，实际需要API调用）
 * 注意: 在生产环境中需要使用真实的Unsplash API
 */
async function fetchUnsplashImage(char: string): Promise<string | null> {
  try {
    const searchTerm = CHARACTER_IMAGE_MAP[char] || char;
    
    // 这里使用Unsplash的免费API
    // 实际项目中应该使用自己的API密钥
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(searchTerm)}&count=1&client_id=YOUR_UNSPLASH_API_KEY`
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return data.results[0].urls.regular;
    }

    return null;
  } catch (error) {
    console.warn('Failed to fetch image from Unsplash:', error);
    return null;
  }
}

/**
 * 获取汉字的Emoji备用方案
 */
export function getCharacterEmoji(char: string): string {
  return CHARACTER_EMOJI_MAP[char] || '📖';
}

/**
 * 预加载图片（检查URL是否有效）
 */
export function preloadImage(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

/**
 * 生成简单的SVG图形作为备用方案
 */
export function generateCharacterSVG(char: string): string {
  const emoji = CHARACTER_EMOJI_MAP[char] || '📖';
  
  return `
    <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#F5F0FF" rx="20"/>
      <text x="100" y="120" font-size="80" text-anchor="middle" dominant-baseline="middle">
        ${emoji}
      </text>
      <text x="100" y="160" font-size="24" font-weight="bold" text-anchor="middle" fill="#666">
        ${char}
      </text>
    </svg>
  `;
}

/**
 * 获取SVG的Data URL
 */
export function getCharacterSVGDataUrl(char: string): string {
  const svg = generateCharacterSVG(char);
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * 批量预加载图片
 */
export async function preloadImages(urls: string[]): Promise<Map<string, boolean>> {
  const results = new Map<string, boolean>();
  
  for (const url of urls) {
    const isValid = await preloadImage(url);
    results.set(url, isValid);
  }
  
  return results;
}
