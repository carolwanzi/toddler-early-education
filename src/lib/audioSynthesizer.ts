// ============================================================
// Audio Synthesizer - Web Audio API 音效生成系统
// 设计风格: 儿童友好的简单音效 (无需外部文件)
// ============================================================

// 获取或创建 AudioContext
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
}

// 恢复 AudioContext (某些浏览器需要用户交互才能播放声音)
export function resumeAudioContext() {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
}

// ============================================================
// 基础音效生成函数
// ============================================================

/**
 * 播放简单的正弦波音调
 * @param frequency 频率 (Hz)
 * @param duration 持续时间 (秒)
 * @param volume 音量 (0-1)
 */
export function playTone(frequency: number, duration: number, volume: number = 0.3) {
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.value = frequency;
  oscillator.type = 'sine';
  
  // 淡入淡出
  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(volume, now + 0.05);
  gainNode.gain.linearRampToValueAtTime(0, now + duration - 0.05);
  
  oscillator.start(now);
  oscillator.stop(now + duration);
}

/**
 * 播放鼓声 (低频脉冲)
 */
export function playDrumBeat(volume: number = 0.4) {
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.setValueAtTime(150, now);
  oscillator.frequency.exponentialRampToValueAtTime(0.01, now + 0.5);
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(volume, now);
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
  
  oscillator.start(now);
  oscillator.stop(now + 0.5);
}

/**
 * 播放拍手声 (白噪声脉冲)
 */
export function playClap(volume: number = 0.3) {
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  
  // 创建白噪声
  const bufferSize = ctx.sampleRate * 0.15;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  
  const source = ctx.createBufferSource();
  const gainNode = ctx.createGain();
  
  source.buffer = buffer;
  source.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  gainNode.gain.setValueAtTime(volume, now);
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
  
  source.start(now);
}

/**
 * 播放成功音效 (上升的两个音调)
 */
export function playSuccessSound() {
  playTone(523.25, 0.2, 0.4); // C5
  setTimeout(() => playTone(659.25, 0.3, 0.4), 150); // E5
}

/**
 * 播放错误音效 (下降的音调)
 */
export function playErrorSound() {
  playTone(392, 0.15, 0.3); // G4
  setTimeout(() => playTone(329.63, 0.15, 0.3), 100); // E4
}

/**
 * 播放星星收集音效 (清脆的上升音)
 */
export function playStarCollect() {
  playTone(784, 0.1, 0.3); // G5
  setTimeout(() => playTone(987.77, 0.15, 0.3), 80); // B5
}

// ============================================================
// 动物叫声
// ============================================================

export function playCatSound() {
  // 喵喵: 中频音调
  playTone(440, 0.3, 0.3); // A4
  setTimeout(() => playTone(523.25, 0.3, 0.3), 350); // C5
}

export function playDogSound() {
  // 汪汪: 低频音调
  playTone(196, 0.25, 0.4); // G3
  setTimeout(() => playTone(246.94, 0.25, 0.4), 300); // B3
}

export function playRabbitSound() {
  // 吱吱: 高频短促
  playTone(880, 0.15, 0.25); // A5
  setTimeout(() => playTone(880, 0.15, 0.25), 200); // A5
}

export function playDuckSound() {
  // 嘎嘎: 中低频
  playTone(293.66, 0.2, 0.35); // D4
  setTimeout(() => playTone(329.63, 0.2, 0.35), 250); // E4
}

export function playElephantSound() {
  // 嗷嗷: 低沉长音
  playTone(110, 0.4, 0.4); // A2
  setTimeout(() => playTone(146.83, 0.4, 0.4), 450); // D3
}

export function playLionSound() {
  // 吼吼: 很低的音调
  playTone(82.41, 0.5, 0.45); // E2
  setTimeout(() => playTone(110, 0.5, 0.45), 550); // A2
}

export function playPandaSound() {
  // 嗷嗷: 中频音调
  playTone(349.23, 0.3, 0.3); // F4
  setTimeout(() => playTone(392, 0.3, 0.3), 350); // G4
}

export function playPenguinSound() {
  // 嘎嘎: 高频
  playTone(659.25, 0.2, 0.3); // E5
  setTimeout(() => playTone(739.99, 0.2, 0.3), 250); // F#5
}

// ============================================================
// 节奏游戏音效
// ============================================================

/**
 * 播放节奏模式
 * @param pattern 模式数组: 'beat' 表示鼓声, 'clap' 表示拍手, 'rest' 表示休止
 * @param tempo BPM (每分钟拍数)
 */
export function playRhythmPattern(pattern: string[], tempo: number = 120) {
  const beatDuration = (60 / tempo) * 1000; // 毫秒
  
  pattern.forEach((sound, index) => {
    setTimeout(() => {
      if (sound === 'beat') {
        playDrumBeat(0.35);
      } else if (sound === 'clap') {
        playClap(0.3);
      }
      // 'rest' 不播放声音
    }, index * beatDuration);
  });
}

// ============================================================
// 儿歌旋律 (简化版)
// ============================================================

/**
 * 播放"小星星"旋律的简化版
 */
export function playTwinkleStar() {
  const notes = [
    { freq: 523.25, duration: 0.4 }, // C5
    { freq: 523.25, duration: 0.4 },
    { freq: 523.25, duration: 0.4 },
    { freq: 587.33, duration: 0.4 }, // D5
    { freq: 659.25, duration: 0.8 }, // E5
  ];
  
  let delay = 0;
  notes.forEach((note) => {
    setTimeout(() => playTone(note.freq, note.duration, 0.25), delay);
    delay += note.duration * 1000 + 50;
  });
}

/**
 * 播放"拍手歌"节奏
 */
export function playClappingSongRhythm() {
  playClap(0.3);
  setTimeout(() => playClap(0.3), 300);
  setTimeout(() => playDrumBeat(0.3), 600);
  setTimeout(() => playClap(0.3), 900);
}

// ============================================================
// 工具函数
// ============================================================

/**
 * 播放一系列音调 (用于创建旋律)
 * @param frequencies 频率数组
 * @param duration 每个音的持续时间
 */
export function playMelody(frequencies: number[], duration: number = 0.3) {
  frequencies.forEach((freq, index) => {
    setTimeout(() => playTone(freq, duration, 0.25), index * (duration * 1000 + 50));
  });
}

/**
 * 停止所有声音 (如果需要)
 */
export function stopAllSounds() {
  const ctx = getAudioContext();
  ctx.close();
  audioContext = null;
}
