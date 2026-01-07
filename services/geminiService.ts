import { GoogleGenAI, Type, Schema } from "@google/genai";
import { VocalSettings, SongParameters, GeneratedResult, Language, AppView } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A creative title for the song" },
    stylePrompt: { 
      type: Type.STRING, 
      description: "Musical style output. For Suno: tags. For Douyin: descriptive paragraph." 
    },
    lyrics: { 
      type: Type.STRING, 
      description: "Full lyrics formatted with Suno-compatible tags like [Verse], [Chorus]." 
    },
    explanation: { 
      type: Type.STRING, 
      description: "Brief explanation of the design choices." 
    }
  },
  required: ["title", "stylePrompt", "lyrics", "explanation"]
};

export const generateSunoPrompt = async (
  vocal: VocalSettings,
  song: SongParameters,
  lang: Language,
  mode: AppView = 'suno'
): Promise<GeneratedResult> => {
  
  const isDouyin = mode === 'douyin';

  const systemInstruction = `
    You are an expert music producer and professional prompt engineer for Suno AI (v3.5/v4).
    
    ${isDouyin ? 
      `CONTEXT: You are working in the "Douyin Creative Lab". Your output MUST be a professional Chinese music production brief.
       
       STRICT FORMAT for 'stylePrompt':
       You must generate a single descriptive paragraph in Chinese following this EXACT template:
       一首[氛围感/节奏感/叙事感]的[速度描述，如：慢板/疾速]的[流派]曲，BPM为[数值]，以[核心乐器/编曲基底]为基底，搭配[辅助乐器/织体]。加入[具体的音效采样/环境音]增添[感官描述，如：沉浸感/工业感/复古感]，人声表现为[细致描述人声的音色、唱法和情感表现]，传递出[核心情绪描述]。[主歌/副歌]的旋律走势描述（如：旋律平缓压抑/旋律激昂上行），[间奏/配器]的细节处理，整体氛围[总结词，如：潮湿又孤寂/明亮且充满希望]。

       Example for Douyin: "一首氛围感慢板抒情流行曲，BPM为70，以忧郁钢琴分解和弦为基底，搭配轻柔的弦乐织体。加入淅淅沥沥的雨声采样增添沉浸感，人声带着沙哑的哭腔，传递出被情绪困住的窒息感。主歌旋律平缓压抑，副歌旋律下行，加强悲伤情绪，间奏以合成器铺陈出朦胧的雨雾感，整体氛围潮湿又孤寂。"
       
       LYRICS: Should be high-impact, emotional, and catchy for short video audiences.` : 
      
      `CONTEXT: You are working in the "Suno Architect" studio.
       STRICT FORMAT for 'stylePrompt':
       Output a concise, comma-separated list of English tags optimized for Suno (e.g., 'Lo-fi, chill, female husky vocals, 808 bass, 120bpm').`
    }

    MOOD & TONE CONFIGURATION:
    - Tone Scale (0 Serious to 100 Playful): Current value is ${song.tone}. 
    - At low values (Serious), use professional, technical, or dark/heavy musical terminology.
    - At high values (Playful), use lighthearted, vibrant, or quirky musical terminology.

    ADDITIONAL GUIDELINES:
    1. Write 'explanation' in ${lang === 'cn' ? 'Chinese' : 'English'}.
    2. Write lyrics in ${lang === 'cn' ? 'Chinese' : 'English'}.
    3. Ensure Vocal Identity (Gender: ${vocal.gender}, Timbre: ${vocal.timbre}, Emotion: ${vocal.emotion}) is explicitly described in the style section.` ;

  const userPrompt = `
    Mode: ${mode === 'douyin' ? 'Douyin Lab' : 'Suno Architect'}
    GENRE: ${song.genre}
    BPM: ${song.bpm}
    KEY: ${song.key}
    MOOD: ${song.mood}
    STRUCTURE: ${song.structure}
    TOPIC: ${song.topic}
    TONE: ${song.tone}/100
    VOCAL: ${vocal.gender}, ${vocal.timbre}, ${vocal.emotion}, ${vocal.customDescriptors}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.8, 
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedResult;
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};