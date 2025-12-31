
import React, { useState } from 'react';
import BotWidget from './components/BotWidget';
import { INITIAL_CONFIG, generateExtensivePrompt } from './constants';

const App: React.FC = () => {
  const [config, setConfig] = useState(INITIAL_CONFIG);
  const fullPrompt = generateExtensivePrompt(config);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(fullPrompt);
    alert("Full prompt copied to clipboard! Ready for Google AI Studio.");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-8 lg:p-12 overflow-x-hidden">
      <header className="max-w-6xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-[#987da9]/20 text-[#987da9] border border-[#987da9]/40 text-[10px] font-bold rounded-full uppercase tracking-widest">Voice Architecture 2.0</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight">
            Alygent <span className="text-white italic">Outreach</span>
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl text-lg leading-relaxed">
            Configure your solid-themed B2B voice strategist. Experience the <span className="text-[#987da9] font-bold">Innovative Blob</span> interface on the bottom right.
          </p>
        </div>
        <button 
          onClick={copyToClipboard}
          className="group flex items-center gap-3 px-8 py-4 bg-[#987da9] text-white font-black rounded-full hover:bg-white hover:text-[#050505] transition-all active:scale-95 shadow-2xl"
        >
          <i className="fa-solid fa-bolt group-hover:rotate-12 transition-transform"></i>
          GET TRAINING PROMPT
        </button>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <section className="lg:col-span-5 flex flex-col gap-8">
          <div className="glass-card rounded-[40px] p-10">
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
              <i className="fa-solid fa-sliders text-[#987da9]"></i>
              System Config
            </h2>
            
            <div className="space-y-6">
              {[
                { label: 'Brand Name', key: 'brandName' },
                { label: 'Owner (AMJ)', key: 'ownerName' },
                { label: 'Base URL', key: 'website' },
                { label: 'Tone of Voice', key: 'tone' }
              ].map((item) => (
                <div key={item.key}>
                  <label className="text-[10px] text-gray-400 uppercase tracking-widest font-black mb-2 block">{item.label}</label>
                  <input 
                    type="text" 
                    value={(config as any)[item.key]}
                    onChange={(e) => setConfig({...config, [item.key]: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-[#987da9] transition-all text-white placeholder-gray-600"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-[40px] p-10 bg-white text-[#050505]">
            <h3 className="font-black text-xl mb-4">Deployment Specs</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                'Solid #987DA9 Theme',
                'Floating Morphing Blob UI',
                'Voice-Only Engagement',
                'Engaging Orb Interaction',
                'Gemini 2.5 Live Integration'
              ].map((spec, i) => (
                <div key={i} className="flex items-center gap-3 font-bold text-sm">
                  <div className="w-5 h-5 rounded-full bg-[#987da9] flex items-center justify-center text-white">
                    <i className="fa-solid fa-check text-[10px]"></i>
                  </div>
                  {spec}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lg:col-span-7">
          <div className="glass-card rounded-[40px] p-10 h-full flex flex-col border-[#987da9]/30">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black flex items-center gap-3">
                <i className="fa-solid fa-brain text-[#987da9]"></i>
                Training Engine
              </h2>
              <span className="text-[10px] bg-white text-[#050505] px-3 py-1.5 rounded-full font-black tracking-widest uppercase">Production Ready</span>
            </div>
            
            <div className="flex-1 bg-black/60 rounded-3xl p-8 font-mono text-sm text-gray-300 overflow-y-auto border border-white/5 leading-relaxed custom-scrollbar">
              <pre className="whitespace-pre-wrap">{fullPrompt}</pre>
            </div>
            
            <div className="mt-8 flex items-center gap-4 p-4 rounded-2xl bg-[#987da9]/10 border border-[#987da9]/20">
              <div className="w-12 h-12 rounded-full bg-[#987da9] flex items-center justify-center text-white shrink-0">
                <i className="fa-solid fa-quote-left"></i>
              </div>
              <p className="text-xs text-gray-400 italic">
                This prompt is architected to prioritize high-converting voice interaction for AMJ's outreach services.
              </p>
            </div>
          </div>
        </section>
      </main>

      <BotWidget />

      {/* Solid Decorative Orbs */}
      <div className="fixed -top-40 -left-40 w-[500px] h-[500px] bg-[#987da9]/5 blur-[150px] rounded-full z-[-1]"></div>
      <div className="fixed -bottom-40 -right-40 w-[500px] h-[500px] bg-white/5 blur-[150px] rounded-full z-[-1]"></div>
    </div>
  );
};

export default App;
