// ============================================================
// Text to Speech - 文字转语音系统
// 使用Web Speech API和备用方案
// ============================================================

/**
 * 获取或创建SpeechSynthesis实例
 */
function getSpeechSynthesis(): SpeechSynthesisUtterance | null {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech Synthesis API not supported');
    return null;
  }
  return new SpeechSynthesisUtterance();
}

/**
 * 播放汉字发音
 * @param text 要播放的文本
 * @param lang 语言 ('zh-CN' 中文, 'en-US' 英文)
 * @param rate 语速 (0.5-2, 默认1)
 * @param pitch 音调 (0-2, 默认1)
 */
export function speak(
  text: string,
  lang: string = 'zh-CN',
  rate: number = 1,
  pitch: number = 1
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const utterance = getSpeechSynthesis();
      if (!utterance) {
        reject(new Error('Speech Synthesis not supported'));
        return;
      }

      utterance.text = text;
      utterance.lang = lang;
      utterance.rate = Math.max(0.5, Math.min(2, rate));
      utterance.pitch = Math.max(0, Math.min(2, pitch));
      utterance.volume = 1;

      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(new Error(`Speech error: ${event.error}`));

      // 停止之前的播放
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * 播放汉字及其拼音
 */
export async function speakCharacter(
  char: string,
  pinyin: string,
  rate: number = 0.8
): Promise<void> {
  try {
    // 先播放汉字
    await speak(char, 'zh-CN', rate, 1.2);
    
    // 等待一下，然后播放拼音
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // 播放拼音
    await speak(pinyin, 'zh-CN', rate * 0.9, 1);
  } catch (error) {
    console.warn('Failed to speak character:', error);
  }
}

/**
 * 播放例句
 */
export async function speakSentence(
  sentence: string,
  rate: number = 0.9
): Promise<void> {
  try {
    await speak(sentence, 'zh-CN', rate, 1);
  } catch (error) {
    console.warn('Failed to speak sentence:', error);
  }
}

/**
 * 停止所有语音播放
 */
export function stopSpeech(): void {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * 检查语音合成是否可用
 */
export function isSpeechSynthesisAvailable(): boolean {
  return 'speechSynthesis' in window;
}

/**
 * 获取可用的语言列表
 */
export function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (!('speechSynthesis' in window)) {
    return [];
  }
  return window.speechSynthesis.getVoices();
}

/**
 * 设置特定的语音
 */
export function setVoice(voiceName: string): void {
  const voices = getAvailableVoices();
  const voice = voices.find((v) => v.name === voiceName);
  if (voice) {
    // 保存到localStorage
    localStorage.setItem('preferred-voice', voiceName);
  }
}

/**
 * 获取偏好的语音
 */
export function getPreferredVoice(): SpeechSynthesisVoice | null {
  const voiceName = localStorage.getItem('preferred-voice');
  if (!voiceName) return null;

  const voices = getAvailableVoices();
  return voices.find((v) => v.name === voiceName) || null;
}

/**
 * 获取中文语音（优先选择）
 */
export function getChineseVoice(): SpeechSynthesisVoice | null {
  const voices = getAvailableVoices();
  
  // 优先选择中文语音
  const chineseVoices = voices.filter(
    (v) => v.lang.startsWith('zh') || v.name.includes('Chinese') || v.name.includes('Mandarin')
  );
  
  if (chineseVoices.length > 0) {
    return chineseVoices[0];
  }

  // 如果没有中文语音，返回第一个可用的
  return voices.length > 0 ? voices[0] : null;
}

/**
 * 播放带有特定语音的文本
 */
export function speakWithVoice(
  text: string,
  voiceName?: string,
  rate: number = 1
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const utterance = getSpeechSynthesis();
      if (!utterance) {
        reject(new Error('Speech Synthesis not supported'));
        return;
      }

      utterance.text = text;
      utterance.rate = Math.max(0.5, Math.min(2, rate));
      utterance.volume = 1;

      // 设置语音
      if (voiceName) {
        const voices = getAvailableVoices();
        const voice = voices.find((v) => v.name === voiceName);
        if (voice) {
          utterance.voice = voice;
        }
      } else {
        // 使用中文语音
        const chineseVoice = getChineseVoice();
        if (chineseVoice) {
          utterance.voice = chineseVoice;
        }
      }

      utterance.onend = () => resolve();
      utterance.onerror = (event) => reject(new Error(`Speech error: ${event.error}`));

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * 获取语音合成的状态
 */
export function getSpeechStatus(): {
  speaking: boolean;
  paused: boolean;
  pending: boolean;
} {
  if (!('speechSynthesis' in window)) {
    return { speaking: false, paused: false, pending: false };
  }

  return {
    speaking: window.speechSynthesis.speaking,
    paused: window.speechSynthesis.paused,
    pending: window.speechSynthesis.pending,
  };
}

/**
 * 暂停语音播放
 */
export function pauseSpeech(): void {
  if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();
  }
}

/**
 * 恢复语音播放
 */
export function resumeSpeech(): void {
  if ('speechSynthesis' in window && window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
}
