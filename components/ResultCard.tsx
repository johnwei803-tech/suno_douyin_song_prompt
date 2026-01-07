import React, { useState } from 'react';
import { GeneratedResult, Language, AppView } from '../types';
import { TEXTS } from '../constants';
import { Copy, Check, Music2, Sparkles, Bookmark, BookmarkCheck } from 'lucide-react';

interface Props {
  result: GeneratedResult | null;
  loading: boolean;
  lang: Language;
  view: AppView;
  onSave?: (res: GeneratedResult) => void;
}

const ResultCard: React.FC<Props> = ({ result, loading, lang, view, onSave }) => {
  const [copiedStyle, setCopiedStyle] = useState(false);
  const [copiedLyrics, setCopiedLyrics] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const isDouyin = view === 'douyin';

  const handleCopy = (text: string, type: 'style' | 'lyrics') => {
    navigator.clipboard.writeText(text);
    if (type === 'style') {
      setCopiedStyle(true);
      setTimeout(() => setCopiedStyle(false), 2000);
    } else {
      setCopiedLyrics(true);
      setTimeout(() => setCopiedLyrics(false), 2000);
    }
  };

  const handleSave = () => {
    if (result && onSave) {
      onSave(result);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  if (loading) {
    return (
      <div className={`h-full flex flex-col items-center justify-center p-12 text-slate-500 bg-slate-800/50 rounded-2xl border border-dashed animate-pulse ${isDouyin ? 'border-pink-500/30' : 'border-slate-700'}`}>
        <Sparkles className={`w-12 h-12 mb-4 animate-spin-slow ${isDouyin ? 'text-pink-500' : 'text-indigo-500'}`} />
        <p className="text-lg font-medium">{TEXTS.generating[lang]}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-12 text-slate-600 bg-slate-800/30 rounded-2xl border border-slate-800">
        <Music2 className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-center max-w-xs">{lang === 'en' ? 'Configure parameters on the left to start.' : '在左侧配置参数开始生成。'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in h-full flex flex-col">
      <div className={`p-6 rounded-2xl border transition-colors relative group ${isDouyin ? 'bg-pink-900/10 border-pink-500/30' : 'bg-indigo-900/10 border-indigo-500/30'}`}>
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">{result.title}</h3>
            <p className="text-slate-400 text-sm max-w-lg">{result.explanation}</p>
          </div>
          <button 
            onClick={handleSave}
            disabled={isSaved}
            className={`p-2 rounded-xl border transition-all ${
              isSaved 
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' 
                : isDouyin 
                  ? 'bg-white/5 border-white/10 text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30' 
                  : 'bg-white/5 border-white/10 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/30'
            }`}
            title={TEXTS.saveDesign[lang]}
          >
            {isSaved ? <BookmarkCheck className="w-6 h-6" /> : <Bookmark className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Style Section */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-lg">
        <div className="bg-slate-900/50 px-6 py-3 border-b border-slate-700 flex justify-between items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {isDouyin ? TEXTS.douyinStyleLabel[lang] : TEXTS.stylePromptLabel[lang]}
          </span>
          <button
            onClick={() => handleCopy(result.stylePrompt, 'style')}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-full transition-colors text-white ${isDouyin ? 'bg-pink-600 hover:bg-pink-500' : 'bg-indigo-600 hover:bg-indigo-500'}`}
          >
            {copiedStyle ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copiedStyle ? TEXTS.copied[lang] : TEXTS.copy[lang]}
          </button>
        </div>
        <div className="p-6">
          <p className={`font-medium leading-relaxed ${isDouyin ? 'text-pink-200 text-base italic' : 'font-mono text-indigo-300 text-lg'}`}>
            {result.stylePrompt}
          </p>
        </div>
      </div>

      {/* Lyrics Section */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-lg flex-1 min-h-0 flex flex-col">
        <div className="bg-slate-900/50 px-6 py-3 border-b border-slate-700 flex justify-between items-center shrink-0">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{TEXTS.lyricsLabel[lang]}</span>
          <button
            onClick={() => handleCopy(result.lyrics, 'lyrics')}
            className="flex items-center gap-1 text-xs bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded-full transition-colors"
          >
            {copiedLyrics ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copiedLyrics ? TEXTS.copied[lang] : TEXTS.copy[lang]}
          </button>
        </div>
        <div className="p-6 overflow-y-auto bg-slate-900/30 flex-1 custom-scrollbar">
          <pre className="font-sans text-slate-300 whitespace-pre-wrap leading-relaxed">{result.lyrics}</pre>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;