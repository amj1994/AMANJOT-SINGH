
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { BotState } from '../types';
import { INITIAL_CONFIG, generateExtensivePrompt } from '../constants';
import { encode, decode, decodeAudioData } from '../services/audioUtils';

const BotWidget: React.FC = () => {
  const [state, setState] = useState<BotState>(BotState.IDLE);
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const [isHovered, setIsHovered] = useState(false);

  const stopSession = () => {
    setState(BotState.IDLE);
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
    // Logic to terminate the live session would go here
  };

  const startSession = async () => {
    try {
      setState(BotState.CONNECTING);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = audioCtx;

      const systemInstruction = generateExtensivePrompt(INITIAL_CONFIG);

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: systemInstruction,
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          }
        },
        callbacks: {
          onopen: () => {
            setState(BotState.ACTIVE);
            setupMicrophone(sessionPromise);
          },
          onmessage: async (message: LiveServerMessage) => {
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData && audioContextRef.current) {
              const buffer = await decodeAudioData(
                decode(audioData),
                audioContextRef.current,
                24000,
                1
              );
              playAudio(buffer);
            }
          },
          onerror: (e) => {
            console.error(e);
            setState(BotState.ERROR);
            setTimeout(() => setState(BotState.IDLE), 3000);
          },
          onclose: () => setState(BotState.IDLE)
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setState(BotState.ERROR);
      setTimeout(() => setState(BotState.IDLE), 3000);
    }
  };

  const setupMicrophone = async (sessionPromise: Promise<any>) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);

      processor.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        const l = inputData.length;
        const int16 = new Int16Array(l);
        for (let i = 0; i < l; i++) {
          int16[i] = inputData[i] * 32768;
        }
        const pcmBlob = {
          data: encode(new Uint8Array(int16.buffer)),
          mimeType: 'audio/pcm;rate=16000',
        };

        sessionPromise.then(session => {
          session.sendRealtimeInput({ media: pcmBlob });
        });
      };

      source.connect(processor);
      processor.connect(inputCtx.destination);
    } catch (err) {
      console.error("Mic error", err);
    }
  };

  const playAudio = (buffer: AudioBuffer) => {
    if (!audioContextRef.current) return;
    const ctx = audioContextRef.current;
    nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(nextStartTimeRef.current);
    nextStartTimeRef.current += buffer.duration;
    sourcesRef.current.add(source);
    source.onended = () => sourcesRef.current.delete(source);
  };

  const handleToggle = () => {
    if (state === BotState.IDLE) {
      startSession();
    } else {
      stopSession();
    }
  };

  return (
    <div className="fixed bottom-12 right-12 z-[9999]">
      <div className="relative flex flex-col items-center">
        
        {/* Modern Interactive Tooltip */}
        {(isHovered || state !== BotState.IDLE) && (
          <div className="absolute bottom-full mb-10 whitespace-nowrap bg-white text-[#050505] px-5 py-2.5 rounded-full text-[11px] font-black shadow-[0_10px_30px_rgba(152,125,169,0.5)] animate-bounce border border-[#987da9]/20">
            {state === BotState.IDLE && "START VOICE CONSULTATION"}
            {state === BotState.CONNECTING && "ESTABLISHING FREQUENCY..."}
            {state === BotState.ACTIVE && "ALYGENT IS LISTENING"}
            {state === BotState.ERROR && "CONNECTION INTERRUPTED"}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-white"></div>
          </div>
        )}

        {/* Contemporary Circular Bot Container */}
        <div className={`relative w-28 h-28 flex items-center justify-center animate-float`}>
          
          {/* Outer Orbitals (Always Visible, Contemporary Feel) */}
          <div className="orbit-ring"></div>
          <div className="aura"></div>
          
          {/* Pulse Waves (Active Only) */}
          {state === BotState.ACTIVE && (
            <>
              <div className="wave-pulse" style={{ animationDelay: '0s' }}></div>
              <div className="wave-pulse" style={{ animationDelay: '0.6s' }}></div>
              <div className="wave-pulse" style={{ animationDelay: '1.2s' }}></div>
            </>
          )}

          {/* The Core Circular Button */}
          <button 
            onClick={handleToggle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`
              relative w-20 h-20 circle-blob flex items-center justify-center z-10 transition-all duration-500
              ${state === BotState.IDLE ? 'hover:scale-110 active:scale-90' : 'scale-105'}
              ${state === BotState.ERROR ? 'bg-red-500 shadow-red-500/50' : 'bg-[#987da9]'}
              border-[3px] border-white/20
            `}
          >
            {/* High-Tech Internal Glow */}
            <div className="absolute inset-2 rounded-full border border-white/10"></div>
            
            {/* Interaction Icons */}
            <div className="text-white text-2xl drop-shadow-lg">
              {state === BotState.IDLE && <i className="fa-solid fa-microphone-lines"></i>}
              {state === BotState.CONNECTING && <i className="fa-solid fa-circle-notch animate-spin"></i>}
              {state === BotState.ACTIVE && <i className="fa-solid fa-waveform-lines animate-pulse"></i>}
              {state === BotState.ERROR && <i className="fa-solid fa-bolt-slash"></i>}
            </div>
            
            {/* White Energy Arc (Refinement) */}
            <div className="absolute inset-0 rounded-full border-t-2 border-white/40 opacity-50 animate-[spin_4s_linear_infinite]"></div>
          </button>
        </div>

        {/* Brand Status Indicator */}
        <div className="mt-4 flex flex-col items-center gap-1">
          <p className="text-[9px] font-black text-white tracking-[0.3em] uppercase opacity-40">
            {INITIAL_CONFIG.brandName}
          </p>
          {state === BotState.ACTIVE && (
             <div className="flex gap-1">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-1 h-1 rounded-full bg-white animate-bounce`} style={{ animationDelay: `${i * 0.15}s` }}></div>
                ))}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BotWidget;
