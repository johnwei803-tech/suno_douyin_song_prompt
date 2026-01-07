import React, { useState, useRef, useEffect } from 'react';
import { SongParameters, Language, AppView } from '../types';
import { TEXTS, GENRES, STRUCTURES, KEYS } from '../constants';
import { Music, ListMusic, KeyRound, Sparkles, X, ChevronDown, Plus, Sliders } from 'lucide-react';

interface Props {
  params: SongParameters;
  onChange: (s: SongParameters) => void;
  lang: Language;
  view: AppView;
}

const SongPanel: React.FC<Props> = ({ params, onChange, lang, view }) => {
  const [genreInput, setGenreInput] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isDouyin = view === 'douyin';
  const activeGenres = GENRES;
  
  // Filter structures based on view
  const activeStructures = STRUCTURES.filter(s => {
    if (s.douyinOnly) return isDouyin;
    return true;
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (key: keyof SongParameters, value: string) => {
    onChange({ ...params, [key]: value });
  };

  const selectedGenres = params.genre 
    ? params.genre.split(',').map(s => s.trim()).filter(Boolean) 
    : [];

  const addGenre = (val: string) => {
    const trimmed = val.trim();
    if (trimmed && !selectedGenres.includes(trimmed)) {
      const newGenres = [...selectedGenres, trimmed];
      onChange({ ...params, genre: newGenres.join(', ') });
    }
    setGenreInput('');
  };

  const removeGenre = (val: string) => {
    const newGenres = selectedGenres.filter(g => g !== val);
    onChange({ ...params, genre: newGenres.join(', ') });
  };

  const getGenreLabel = (val: string) => {
    const found = activeGenres.find(g => g.value === val);
    return found ? found.label[lang] : val;
  };

  return (
    <div className={`p-6 rounded-2xl border shadow-xl mt-6 transition-colors duration-700 ${isDouyin ? 'bg-slate-900/60 border-pink-500/20 shadow-pink-900/5' : 'bg-slate-800 border-slate-700 shadow-indigo-900/5'}`}>
      <div className={`flex items-center gap-2 mb-6 ${isDouyin ? 'text-pink-400' : 'text-blue-400'}`}>
        <Music className="w-6 h-6" />
        <h2 className="text-xl font-bold">{TEXTS.songDetails[lang]}</h2>
      </div>

      <div className="space-y-6">
        {/* Multi-select Genre Input */}
        <div className="relative" ref={dropdownRef}>
          <label className="block text-slate-400 text-sm mb-2 font-medium">{TEXTS.genre[lang]}</label>
          <div 
            className={`w-full bg-slate-950/50 border rounded-lg p-2 min-h-[50px] flex flex-wrap gap-2 items-center transition-all cursor-text ${isDouyin ? 'border-pink-500/30 focus-within:ring-pink-500/50' : 'border-slate-700 focus-within:ring-blue-500'}`}
            onClick={() => setShowDropdown(true)}
          >
            {selectedGenres.map((genre) => (
              <div key={genre} className={`border text-sm px-2 py-1 rounded-md flex items-center gap-1 ${isDouyin ? 'bg-pink-500/20 border-pink-500/40 text-pink-200' : 'bg-blue-500/20 border-blue-500/40 text-blue-200'}`}>
                <span>{getGenreLabel(genre)}</span>
                <button onClick={(e) => { e.stopPropagation(); removeGenre(genre); }} className="hover:text-white transition-colors p-0.5 rounded-full hover:bg-white/10">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <input
              type="text"
              value={genreInput}
              onChange={(e) => { setGenreInput(e.target.value); setShowDropdown(true); }}
              placeholder={selectedGenres.length === 0 ? (lang === 'en' ? "Select styles..." : "选择流派...") : ""}
              className="bg-transparent border-none outline-none text-white text-sm flex-1 min-w-[80px] h-8"
              onKeyDown={(e) => e.key === 'Enter' && addGenre(genreInput)}
            />
          </div>

          {showDropdown && (
            <div className="absolute z-10 w-full mt-2 bg-slate-800 border border-slate-600 rounded-lg shadow-2xl max-h-60 overflow-y-auto custom-scrollbar">
              <div className="p-1 grid grid-cols-2 gap-1">
                {activeGenres.map(g => (
                  <button key={g.value} onClick={() => addGenre(g.value)} className={`text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white rounded-md flex items-center justify-between group ${selectedGenres.includes(g.value) ? 'opacity-50 pointer-events-none' : ''}`}>
                    <span>{g.label[lang]}</span>
                    <Plus className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
           <div>
            <label className="block text-slate-400 text-sm mb-2 font-medium flex items-center gap-2">
               <ListMusic className="w-4 h-4" />
               {TEXTS.structure[lang]}
            </label>
            <select
              value={params.structure}
              onChange={(e) => handleChange('structure', e.target.value)}
              className={`w-full bg-slate-950 border rounded-lg p-3 text-white outline-none appearance-none transition-all cursor-pointer ${isDouyin ? 'border-pink-500/30' : 'border-slate-700'}`}
            >
              {activeStructures.map((s) => (
                <option key={s.value} value={s.value}>{s.label[lang]}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 text-sm mb-2 font-medium">{TEXTS.bpm[lang]}</label>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <input
                type="range" min="60" max="180" step="5"
                value={params.bpm || '128'}
                onChange={(e) => handleChange('bpm', e.target.value)}
                className={`w-full h-2 rounded-lg appearance-none cursor-pointer mb-2 ${isDouyin ? 'accent-pink-500' : 'accent-blue-500'}`}
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>60</span>
                <span className={`font-bold ${isDouyin ? 'text-pink-400' : 'text-blue-400'}`}>{params.bpm || 128} BPM</span>
                <span>180</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tone Slider */}
        <div>
          <label className="block text-slate-400 text-sm mb-2 font-medium flex items-center gap-2">
             <Sliders className="w-4 h-4" />
             {TEXTS.tone[lang]}
          </label>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
            <input
              type="range" min="0" max="100" step="1"
              value={params.tone || '50'}
              onChange={(e) => handleChange('tone', e.target.value)}
              className={`w-full h-2 rounded-lg appearance-none cursor-pointer mb-3 ${isDouyin ? 'accent-pink-500 bg-pink-900/20' : 'accent-indigo-500 bg-indigo-900/20'}`}
            />
            <div className="flex justify-between text-[10px] uppercase tracking-wider font-bold">
              <span className={parseInt(params.tone) < 40 ? (isDouyin ? 'text-pink-400' : 'text-indigo-400') : 'text-slate-600'}>
                {TEXTS.serious[lang]}
              </span>
              <span className={parseInt(params.tone) > 60 ? (isDouyin ? 'text-pink-400' : 'text-indigo-400') : 'text-slate-600'}>
                {TEXTS.playful[lang]}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
           <div>
            <label className="block text-slate-400 text-sm mb-2 font-medium flex items-center gap-2">
               <KeyRound className="w-4 h-4" /> {TEXTS.key[lang]}
            </label>
            <select
              value={params.key}
              onChange={(e) => handleChange('key', e.target.value)}
              className={`w-full bg-slate-950 border rounded-lg p-3 text-white outline-none appearance-none cursor-pointer ${isDouyin ? 'border-pink-500/30' : 'border-slate-700'}`}
            >
              <option value="">-- {lang === 'en' ? 'Default' : '默认'} --</option>
              {KEYS.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-2 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> {TEXTS.mood[lang]}
            </label>
            <input
              type="text" value={params.mood}
              onChange={(e) => handleChange('mood', e.target.value)}
              placeholder={TEXTS.moodPlaceholder[lang]}
              className={`w-full bg-slate-950 border rounded-lg p-3 text-white outline-none ${isDouyin ? 'border-pink-500/30' : 'border-slate-700'}`}
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-400 text-sm mb-2 font-medium">{TEXTS.topic[lang]}</label>
          <textarea
            value={params.topic}
            onChange={(e) => handleChange('topic', e.target.value)}
            placeholder={TEXTS.topicPlaceholder[lang]}
            rows={3}
            className={`w-full bg-slate-950 border rounded-lg p-3 text-white outline-none resize-none ${isDouyin ? 'border-pink-500/30' : 'border-slate-700'}`}
          />
        </div>
      </div>
    </div>
  );
};

export default SongPanel;