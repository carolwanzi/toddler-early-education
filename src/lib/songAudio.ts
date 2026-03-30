// ============================================================
// Song Audio - 儿歌和词汇音效系统
// 基于 Web Audio API 生成儿歌旋律和词汇学习音效
// ============================================================

import { playTone, playClap, playDrumBeat } from './audioSynthesizer';

// 儿歌旋律映射
const SONG_MELODIES: Record<string, { freq: number; duration: number }[]> = {
  twinkle: [
    { freq: 523.25, duration: 0.4 }, // C5
    { freq: 523.25, duration: 0.4 },
    { freq: 783.99, duration: 0.4 }, // G5
    { freq: 783.99, duration: 0.4 },
    { freq: 880, duration: 0.4 },     // A5
    { freq: 880, duration: 0.4 },
    { freq: 783.99, duration: 0.8 },  // G5
  ],
  wheels: [
    { freq: 523.25, duration: 0.3 }, // C5
    { freq: 587.33, duration: 0.3 }, // D5
    { freq: 659.25, duration: 0.3 }, // E5
    { freq: 523.25, duration: 0.3 }, // C5
    { freq: 659.25, duration: 0.3 }, // E5
    { freq: 698.46, duration: 0.6 }, // F5
  ],
  head_shoulders: [
    { freq: 523.25, duration: 0.25 }, // C5
    { freq: 587.33, duration: 0.25 }, // D5
    { freq: 659.25, duration: 0.25 }, // E5
    { freq: 698.46, duration: 0.25 }, // F5
    { freq: 783.99, duration: 0.25 }, // G5
    { freq: 783.99, duration: 0.5 },  // G5
  ],
  if_happy: [
    { freq: 523.25, duration: 0.3 }, // C5
    { freq: 523.25, duration: 0.3 },
    { freq: 659.25, duration: 0.3 }, // E5
    { freq: 659.25, duration: 0.3 },
    { freq: 783.99, duration: 0.3 }, // G5
    { freq: 783.99, duration: 0.6 },
  ],
};

/**
 * 播放儿歌旋律
 * @param songId 儿歌ID
 */
export function playSongMelody(songId: string) {
  const melody = SONG_MELODIES[songId];
  if (!melody) return;

  let delay = 0;
  melody.forEach((note) => {
    setTimeout(() => playTone(note.freq, note.duration, 0.25), delay);
    delay += note.duration * 1000 + 50;
  });
}

/**
 * 播放儿歌节奏伴奏
 * @param bpm 每分钟拍数
 * @param beats 拍数
 */
export function playSongRhythm(bpm: number = 120, beats: number = 4) {
  const beatDuration = (60 / bpm) * 1000;

  for (let i = 0; i < beats; i++) {
    setTimeout(() => {
      if (i % 2 === 0) {
        playDrumBeat(0.2);
      } else {
        playClap(0.15);
      }
    }, i * beatDuration);
  }
}

/**
 * 播放词汇分类切换音效
 * @param categoryId 分类ID
 */
export function playVocabCategorySound(categoryId: string) {
  // 不同分类用不同音调
  const freqMap: Record<string, number> = {
    body: 523.25,
    family: 587.33,
    food: 659.25,
    animal: 698.46,
    nature: 783.99,
  };
  const freq = freqMap[categoryId] || 659.25;
  playTone(freq, 0.2, 0.3);
  setTimeout(() => playTone(freq * 1.25, 0.15, 0.25), 150);
}

/**
 * 播放词汇学习音效（轻快的提示音）
 */
export function playVocabSound() {
  playTone(659.25, 0.15, 0.2); // E5
  setTimeout(() => playTone(783.99, 0.2, 0.25), 120); // G5
}
