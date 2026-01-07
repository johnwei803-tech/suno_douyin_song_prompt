import { Translation } from './types';

export const TEXTS: Translation = {
  appTitle: { en: 'Suno Architect', cn: 'Suno 音乐架构师' },
  appSubtitle: { en: 'Gemini-Powered Music Prompt Generator', cn: 'Gemini 驱动的专业音乐提示词生成器' },
  douyinTitle: { en: 'Douyin Lab', cn: '抖音创作实验室' },
  douyinSubtitle: { en: 'Viral Short-Video Music Designer', cn: '抖音爆款短视频音乐设计' },
  
  generateBtn: { en: 'Generate Prompts', cn: '生成提示词' },
  generating: { en: 'Designing Song...', cn: '正在设计歌曲...' },
  
  // Section Headers
  vocalIdentity: { en: 'Vocal Identity', cn: '人声特性 (Vocal Identity)' },
  songDetails: { en: 'Song Details', cn: '歌曲细节 (Song Details)' },
  results: { en: 'Generated Output', cn: '生成结果' },
  presets: { en: 'Vocal Presets', cn: '人声预设库' },
  library: { en: 'Design Library', cn: '收藏灵感库' },
  history: { en: 'Generation History', cn: '生成历史' },

  // Labels
  gender: { en: 'Vocal Gender', cn: '人声性别 (Gender)' },
  timbre: { en: 'Timbre / Texture', cn: '音色 / 质感 (Timbre)' },
  emotion: { en: 'Emotion / Mood', cn: '情感 / 氛围 (Emotion)' },
  customDesc: { en: 'Custom Descriptors', cn: '自定义描述 (Custom)' },
  genre: { en: 'Musical Genre', cn: '音乐流派 (Genre)' },
  bpm: { en: 'Tempo (BPM)', cn: '速度 (BPM)' },
  key: { en: 'Musical Key', cn: '调号 (Key)' },
  mood: { en: 'Mood / Atmosphere', cn: '整体氛围 (Mood)' },
  tone: { en: 'Overall Tone', cn: '整体语调 (Tone)' },
  serious: { en: 'Serious', cn: '严肃' },
  playful: { en: 'Playful', cn: '活泼' },
  topic: { en: 'Song Topic / Story', cn: '歌曲主题 / 故事' },
  structure: { en: 'Song Structure', cn: '歌曲结构 (Structure)' },
  
  // Actions
  copy: { en: 'Copy', cn: '复制' },
  copied: { en: 'Copied!', cn: '已复制!' },
  savePreset: { en: 'Save Preset', cn: '保存预设' },
  saveDesign: { en: 'Save to Library', cn: '收藏' },
  saved: { en: 'Saved!', cn: '已收藏!' },
  loadPreset: { en: 'Load', cn: '加载' },
  delete: { en: 'Delete', cn: '删除' },
  clearHistory: { en: 'Clear History', cn: '清空历史' },
  
  // Placeholders
  topicPlaceholder: { en: 'e.g., A cyberpunk chase in Neo-Tokyo...', cn: '例如：新东京的赛博朋克追逐战...' },
  customDescPlaceholder: { en: 'e.g., breathy, edge, vibrato', cn: '例如：气声、颗粒感、颤音' },
  moodPlaceholder: { en: 'e.g., Dark, Ethereal, Nostalgic', cn: '例如：黑暗、空灵、怀旧' },
  
  // Results
  stylePromptLabel: { en: 'Style Prompt (Suno)', cn: '风格提示词 (Suno Style)' },
  douyinStyleLabel: { en: 'Viral Description (Douyin)', cn: '爆款氛围描述 (抖音专供)' },
  lyricsLabel: { en: 'Lyrics', cn: '歌词' },
};

export const GENRES = [
  { value: 'pop', label: { en: 'Pop', cn: '流行 (Pop)' } },
  { value: 'cpop', label: { en: 'C-Pop', cn: '华语流行 (C-Pop)' } },
  { value: 'ballad', label: { en: 'Ballad', cn: '抒情 (Ballad)' } },
  { value: 'rock', label: { en: 'Rock', cn: '摇滚 (Rock)' } },
  { value: 'hiphop', label: { en: 'Hip Hop', cn: '嘻哈 (Hip Hop)' } },
  { value: 'trap', label: { en: 'Trap', cn: '陷阱 (Trap)' } },
  { value: 'rnb', label: { en: 'R&B / Soul', cn: '节奏蓝调 (R&B)' } },
  { value: 'electronic', label: { en: 'Electronic', cn: '电子 (EDM)' } },
  { value: 'phonk', label: { en: 'Phonk', cn: 'Phonk (车载)' } },
  { value: 'future_bass', label: { en: 'Future Bass', cn: '未来贝斯' } },
  { value: 'cyberpunk', label: { en: 'Cyberpunk', cn: '赛博朋克' } },
  { value: 'lofi', label: { en: 'Lo-fi', cn: '低保真 (Lo-fi)' } },
  { value: 'folk', label: { en: 'Folk', cn: '民谣 (Folk)' } },
  { value: 'guofeng', label: { en: 'Guofeng', cn: '国风/古风' } },
];

export const TIMBRES = [
  { value: 'clear', label: { en: 'Clear & Resonant', cn: '清晰共鸣 (Clear)' } },
  { value: 'husky', label: { en: 'Husky / Raspy', cn: '沙哑/烟嗓 (Husky)' } },
  { value: 'airy', label: { en: 'Airy / Ethereal', cn: '空灵/气声 (Airy)' } },
  { value: 'belting', label: { en: 'Belting / Powerful', cn: '高亢/强混声 (Belting)' } },
  { value: 'deep', label: { en: 'Deep / Baritone', cn: '深沉/低音 (Deep)' } },
  { value: 'robotic', label: { en: 'Robotic', cn: '机械感 (Robotic)' } },
];

export const EMOTIONS = [
  { value: 'uplifting', label: { en: 'Uplifting / Happy', cn: '振奋/快乐 (Uplifting)' } },
  { value: 'melancholic', label: { en: 'Melancholic / Sad', cn: '忧郁/悲伤 (Melancholic)' } },
  { value: 'aggressive', label: { en: 'Aggressive / Angry', cn: '激进/愤怒 (Aggressive)' } },
  { value: 'dreamy', label: { en: 'Dreamy', cn: '梦幻 (Dreamy)' } },
  { value: 'chill', label: { en: 'Chill', cn: '松弛 (Chill)' } },
  { value: 'epic', label: { en: 'Epic / Heroic', cn: '史诗/英雄 (Epic)' } },
];

export const STRUCTURES = [
  { value: 'standard', label: { en: 'Standard Pop (Verse-Chorus)', cn: '标准流行 (Verse-Chorus)' } },
  { value: 'pop_complex', label: { en: 'Pop Complex', cn: '完整结构 (含桥段)' } },
  { value: 'short_hook', label: { en: '15s Viral Hook', cn: '15秒黄金爆点' }, douyinOnly: true },
  { value: 'transition', label: { en: '30s Transformation', cn: '30秒变装转场' }, douyinOnly: true },
  { value: 'intro_drop', label: { en: 'Viral Intro Drop', cn: '高能开头丢点' }, douyinOnly: true },
  { value: 'trend_reveal', label: { en: 'Trend Reveal', cn: '卡点揭秘/变身' }, douyinOnly: true },
  { value: 'climax_loop', label: { en: 'Climax Build & Loop', cn: '高潮堆叠循环' }, douyinOnly: true },
  { value: 'loop', label: { en: 'BGM Loop', cn: '背景音乐循环' } },
];

export const KEYS = [
  'C Major', 'C Minor', 'D Major', 'D Minor', 'E Major', 'E Minor', 
  'F Major', 'F Minor', 'G Major', 'G Minor', 'A Major', 'A Minor', 'B Major', 'B Minor'
];