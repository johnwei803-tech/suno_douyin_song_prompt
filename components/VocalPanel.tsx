import React from 'react';
import { VocalSettings, Language, Preset } from '../types';
import { TEXTS, TIMBRES, EMOTIONS } from '../constants';
import { Mic2, Save, X, Bookmark } from 'lucide-react';

interface Props {
  settings: VocalSettings;
  onChange: (s: VocalSettings) => void;
  lang: Language;
  presets: Preset[];
  onSavePreset: () => void;
  onLoadPreset: (p: Preset) => void;
  onDeletePreset: (id: string) => void;
}

const VocalPanel: React.FC<Props> = ({ 
  settings, 
  onChange, 
  lang, 
  presets, 
  onSavePreset, 
  onLoadPreset, 
  onDeletePreset 
}) => {
  const handleChange = (key: keyof VocalSettings, value: string) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-emerald-400">
          <Mic2 className="w-6 h-6" />
          <h2 className="text-xl font-bold">{TEXTS.vocalIdentity[lang]}</h2>
        </div>
        <button 
          onClick={onSavePreset}
          className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all flex items-center gap-2 text-xs font-bold"
        >
          <Save className="w-3.5 h-3.5" />
          {TEXTS.savePreset[lang]}
        </button>
      </div>

      {/* Presets Strip */}
      {presets.length > 0 && (
        <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2">
            <Bookmark className="w-3 h-3 text-slate-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{TEXTS.presets[lang]}</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {presets.map(p => (
              <div key={p.id} className="flex items-center gap-2 bg-slate-800 border border-slate-700/50 px-3 py-1.5 rounded-full whitespace-nowrap group hover:border-emerald-500/30 transition-all">
                <button 
                  onClick={() => onLoadPreset(p)} 
                  className="text-xs font-semibold text-slate-400 group-hover:text-emerald-400 transition-colors"
                >
                  {p.name}
                </button>
                <button 
                  onClick={() => onDeletePreset(p.id)} 
                  className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-5">
        {/* Gender */}
        <div>
          <label className="block text-slate-400 text-sm mb-2 font-medium">{TEXTS.gender[lang]}</label>
          <div className="grid grid-cols-3 gap-2">
            {['Male', 'Female', 'Duet'].map((g) => (
              <button
                key={g}
                onClick={() => handleChange('gender', g)}
                className={`py-2 px-3 rounded-lg text-sm transition-all ${
                  settings.gender === g
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                    : 'bg-slate-900 text-slate-400 border border-slate-700 hover:border-slate-500'
                }`}
              >
                {lang === 'cn' 
                  ? (g === 'Male' ? '男声' : g === 'Female' ? '女声' : '双人') 
                  : g}
              </button>
            ))}
          </div>
        </div>

        {/* Timbre */}
        <div>
          <label className="block text-slate-400 text-sm mb-2 font-medium">{TEXTS.timbre[lang]}</label>
          <select
            value={settings.timbre}
            onChange={(e) => handleChange('timbre', e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer"
          >
            <option value="">-- Select --</option>
            {TIMBRES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* Emotion */}
        <div>
          <label className="block text-slate-400 text-sm mb-2 font-medium">{TEXTS.emotion[lang]}</label>
          <select
            value={settings.emotion}
            onChange={(e) => handleChange('emotion', e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer"
          >
            <option value="">-- Select --</option>
            {EMOTIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* Custom */}
        <div>
          <label className="block text-slate-400 text-sm mb-2 font-medium">{TEXTS.customDesc[lang]}</label>
          <input
            type="text"
            value={settings.customDescriptors}
            onChange={(e) => handleChange('customDescriptors', e.target.value)}
            placeholder={TEXTS.customDescPlaceholder[lang]}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none placeholder-slate-600"
          />
        </div>
      </div>
    </div>
  );
};

export default VocalPanel;