export type Language = 'en' | 'cn';
export type AppView = 'suno' | 'douyin';

export interface VocalSettings {
  gender: string;
  timbre: string;
  emotion: string;
  customDescriptors: string;
}

export interface SongParameters {
  genre: string;
  bpm: string;
  key: string;
  mood: string;
  structure: string;
  topic: string;
  tone: string; // Range 0-100
  additionalTags: string;
}

export interface GeneratedResult {
  title: string;
  stylePrompt: string;
  lyrics: string;
  explanation: string;
}

export interface SavedDesign extends GeneratedResult {
  id: string;
  timestamp: number;
  view: AppView;
}

export interface Preset {
  id: string;
  name: string;
  vocalSettings: VocalSettings;
}

export interface Translation {
  [key: string]: {
    en: string;
    cn: string;
  };
}