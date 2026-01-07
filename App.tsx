import React, { useState, useEffect } from 'react';
import { Language, AppView, VocalSettings, SongParameters, GeneratedResult, Preset, SavedDesign } from './types';
import { TEXTS } from './constants';
import { generateSunoPrompt } from './services/geminiService';
import VocalPanel from './components/VocalPanel';
import SongPanel from './components/SongPanel';
import ResultCard from './components/ResultCard';
import { Languages, Music2, Rocket, LayoutDashboard, Bookmark, Trash2, Clock, History } from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('cn'); 
  const [view, setView] = useState<AppView>('suno');
  const [loading, setLoading] = useState(false);
  
  // State for Vocal Settings
  const [vocalSettings, setVocalSettings] = useState<VocalSettings>({
    gender: 'Female',
    timbre: 'airy',
    emotion: 'dreamy',
    customDescriptors: ''
  });

  // State for Song Parameters
  const [songParams, setSongParams] = useState<SongParameters>({
    genre: 'ballad',
    bpm: '70',
    key: '',
    mood: '',
    structure: 'standard',
    topic: '',
    tone: '50', 
    additionalTags: ''
  });

  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [presets, setPresets] = useState<Preset[]>([]);
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([]);
  const [historyItems, setHistoryItems] = useState<SavedDesign[]>([]);

  // Load data from Local Storage
  useEffect(() => {
    const storedPresets = localStorage.getItem('suno_presets');
    const storedDesigns = localStorage.getItem('suno_designs');
    const storedHistory = localStorage.getItem('suno_history');
    if (storedPresets) setPresets(JSON.parse(storedPresets));
    if (storedDesigns) setSavedDesigns(JSON.parse(storedDesigns));
    if (storedHistory) setHistoryItems(JSON.parse(storedHistory));
  }, []);

  // Save data to Local Storage
  useEffect(() => {
    localStorage.setItem('suno_presets', JSON.stringify(presets));
  }, [presets]);

  useEffect(() => {
    localStorage.setItem('suno_designs', JSON.stringify(savedDesigns));
  }, [savedDesigns]);

  useEffect(() => {
    localStorage.setItem('suno_history', JSON.stringify(historyItems));
  }, [historyItems]);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await generateSunoPrompt(vocalSettings, songParams, lang, view);
      setResult(data);
      
      // Add to automatic history
      const historyEntry: SavedDesign = {
        ...data,
        id: 'hist_' + Date.now().toString(),
        timestamp: Date.now(),
        view: view
      };
      setHistoryItems(prev => [historyEntry, ...prev].slice(0, 50)); // Keep last 50
    } catch (e) {
      console.error(e);
      alert('Failed to generate prompts. Please check your network or API key.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDesign = (res: GeneratedResult) => {
    // Check if already saved
    if (savedDesigns.find(d => d.title === res.title && d.stylePrompt === res.stylePrompt)) return;
    
    const newDesign: SavedDesign = {
      ...res,
      id: 'save_' + Date.now().toString(),
      timestamp: Date.now(),
      view: view
    };
    setSavedDesigns([newDesign, ...savedDesigns]);
  };

  const loadSavedDesign = (design: SavedDesign) => {
    setResult({
      title: design.title,
      stylePrompt: design.stylePrompt,
      lyrics: design.lyrics,
      explanation: design.explanation
    });
    setView(design.view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteSavedDesign = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedDesigns(savedDesigns.filter(d => d.id !== id));
  };

  const deleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistoryItems(historyItems.filter(d => d.id !== id));
  };

  const clearHistory = () => {
    if (confirm(lang === 'cn' ? '确定要清空所有生成历史吗？' : 'Clear all generation history?')) {
      setHistoryItems([]);
    }
  };

  const savePreset = () => {
    const name = prompt(lang === 'en' ? 'Name this vocal preset:' : '为此声音预设命名:');
    if (name) {
      const newPreset: Preset = {
        id: Date.now().toString(),
        name,
        vocalSettings: { ...vocalSettings }
      };
      setPresets([...presets, newPreset]);
    }
  };

  const loadPreset = (preset: Preset) => {
    setVocalSettings(preset.vocalSettings);
  };

  const deletePreset = (id: string) => {
    setPresets(presets.filter(p => p.id !== id));
  };

  const isDouyin = view === 'douyin';

  return (
    <div className={`min-h-screen relative text-slate-100 flex flex-col font-sans transition-colors duration-700 selection:bg-indigo-500/30 ${isDouyin ? 'bg-[#0a060a]' : 'bg-[#020617]'}`}>
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className={`absolute inset-0 transition-opacity duration-1000 ${isDouyin ? 'bg-[radial-gradient(ellipse_at_top,_#2d0e2d_0%,_#0a060a_100%)]' : 'bg-[radial-gradient(ellipse_at_top,_#0f172a_0%,_#020617_100%)]'}`}></div>
        
        {/* Glow Effects */}
        <div className={`absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full blur-[120px] mix-blend-screen opacity-40 transition-colors duration-700 ${isDouyin ? 'bg-pink-900/30' : 'bg-indigo-900/30'}`}></div>
        <div className={`absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] mix-blend-screen opacity-30 transition-colors duration-700 ${isDouyin ? 'bg-cyan-900/20' : 'bg-purple-900/20'}`}></div>
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        
        {/* Header */}
        <header className="bg-slate-950/40 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-4 group cursor-default">
              <div className="relative">
                <div className={`absolute -inset-1 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500 ${isDouyin ? 'bg-gradient-to-r from-pink-500 to-cyan-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'}`}></div>
                <div className="relative w-11 h-11 bg-slate-900 ring-1 ring-white/10 rounded-xl flex items-center justify-center overflow-hidden">
                   {isDouyin ? <Rocket className="w-6 h-6 text-pink-400" /> : <Music2 className="w-6 h-6 text-indigo-400" />}
                </div>
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold tracking-tight text-white">
                  {isDouyin ? TEXTS.douyinTitle[lang] : TEXTS.appTitle[lang]}
                </h1>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
                  {isDouyin ? TEXTS.douyinSubtitle[lang] : TEXTS.appSubtitle[lang]}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setLang(lang === 'en' ? 'cn' : 'en')}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-bold transition-all border border-white/10"
              >
                <Languages className="w-3.5 h-3.5" />
                {lang === 'en' ? '中文' : 'English'}
              </button>
            </div>
          </div>
        </header>

        {/* Mode Switcher */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-white/5 p-1 rounded-2xl border border-white/10 inline-flex backdrop-blur-md shadow-2xl">
            <button 
              onClick={() => setView('suno')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${view === 'suno' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              {lang === 'cn' ? 'Suno 架构师' : 'Suno Architect'}
            </button>
            <button 
              onClick={() => setView('douyin')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${view === 'douyin' ? 'bg-pink-600 text-white shadow-lg shadow-pink-600/30' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Rocket className="w-4 h-4" />
              {TEXTS.douyinTitle[lang]}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-20">
          
          {/* Settings Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <VocalPanel 
              settings={vocalSettings} 
              onChange={setVocalSettings} 
              lang={lang} 
              presets={presets}
              onSavePreset={savePreset}
              onLoadPreset={loadPreset}
              onDeletePreset={deletePreset}
            />
            
            <SongPanel 
              params={songParams} 
              onChange={setSongParams} 
              lang={lang} 
              view={view}
            />

            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`w-full py-4 rounded-2xl font-bold text-lg shadow-2xl transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] border border-white/10 relative overflow-hidden group
                ${loading 
                  ? 'bg-slate-800 text-slate-400 cursor-not-allowed border-slate-700 shadow-none' 
                  : isDouyin 
                    ? 'bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-500 hover:to-cyan-500 text-white shadow-pink-900/20'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-900/20'
                }`}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                    {TEXTS.generating[lang]}
                  </>
                ) : (
                  <>
                    {TEXTS.generateBtn[lang]}
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Output Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="min-h-[500px]">
               <ResultCard 
                 result={result} 
                 loading={loading} 
                 lang={lang} 
                 view={view} 
                 onSave={handleSaveDesign}
               />
            </div>

            {/* Design Library Section */}
            {savedDesigns.length > 0 && (
              <div className="space-y-4 pt-8 border-t border-white/5 animate-fade-in">
                <div className="flex items-center gap-2 px-1">
                  <Bookmark className={`w-5 h-5 ${isDouyin ? 'text-pink-400' : 'text-indigo-400'}`} />
                  <h3 className="text-lg font-bold text-white">{TEXTS.library[lang]}</h3>
                  <span className="text-xs bg-white/5 px-2 py-0.5 rounded-full text-slate-500">{savedDesigns.length}</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedDesigns.map((design) => (
                    <div 
                      key={design.id}
                      onClick={() => loadSavedDesign(design)}
                      className="group relative bg-slate-900/50 border border-white/5 hover:border-white/20 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-2xl hover:shadow-black/50"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${design.view === 'douyin' ? 'bg-pink-500/10 text-pink-400' : 'bg-indigo-500/10 text-indigo-400'}`}>
                          {design.view}
                        </div>
                        <button 
                          onClick={(e) => deleteSavedDesign(design.id, e)}
                          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/10 hover:text-red-400 text-slate-600 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <h4 className="font-bold text-slate-200 group-hover:text-white transition-colors line-clamp-1 mb-1">{design.title}</h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">{design.stylePrompt}</p>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
                        <Clock className="w-3 h-3" />
                        {new Date(design.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Generation History Section */}
            {historyItems.length > 0 && (
              <div className="space-y-4 pt-8 border-t border-white/5 animate-fade-in">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-slate-500" />
                    <h3 className="text-lg font-bold text-slate-300">{TEXTS.history[lang]}</h3>
                  </div>
                  <button 
                    onClick={clearHistory}
                    className="text-[10px] font-bold text-slate-500 hover:text-red-400 transition-colors uppercase tracking-widest"
                  >
                    {TEXTS.clearHistory[lang]}
                  </button>
                </div>
                
                <div className="space-y-3">
                  {historyItems.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => loadSavedDesign(item)}
                      className="group flex items-center gap-4 bg-white/2 border border-white/5 hover:bg-white/5 rounded-xl p-3 cursor-pointer transition-all"
                    >
                      <div className={`w-1 h-8 rounded-full ${item.view === 'douyin' ? 'bg-pink-500/40' : 'bg-indigo-500/40'}`}></div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors truncate">{item.title}</h4>
                        <div className="flex items-center gap-2">
                           <span className="text-[10px] text-slate-600 italic truncate max-w-[200px]">{item.stylePrompt}</span>
                           <span className="text-[9px] text-slate-700 whitespace-nowrap">
                             {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                           </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                         {/* Check if already in savedDesigns */}
                         {!savedDesigns.some(d => d.title === item.title && d.stylePrompt === item.stylePrompt) && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleSaveDesign(item); }}
                              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-white/10 text-slate-500 hover:text-white transition-all"
                            >
                              <Bookmark className="w-3.5 h-3.5" />
                            </button>
                         )}
                         <button 
                            onClick={(e) => deleteHistoryItem(item.id, e)}
                            className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/10 text-slate-600 hover:text-red-400 transition-all"
                         >
                            <Trash2 className="w-3.5 h-3.5" />
                         </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
};

export default App;