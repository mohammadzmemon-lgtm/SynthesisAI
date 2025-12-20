import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';

interface SynthesisLiveDemoProps {
  onClose: () => void;
}

const SynthesisLiveDemo: React.FC<SynthesisLiveDemoProps> = ({ onClose }) => {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'active' | 'error'>('idle');
  const [transcription, setTranscription] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');
  
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const decodeAudioData = async (
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
  ): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const createBlob = (data: Float32Array) => {
    const int16 = new Int16Array(data.length);
    for (let i = 0; i < data.length; i++) {
      int16[i] = data[i] * 32768;
    }
    return {
      data: encode(new Uint8Array(int16.buffer)),
      mimeType: 'audio/pcm;rate=16000',
    };
  };

  const handleBookDemo = () => {
    stopDemo();
    onClose();
    setTimeout(() => {
      document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const startDemo = async () => {
    if (!process.env.API_KEY) {
      setErrorMsg('Auth Restricted.');
      setStatus('error');
      return;
    }

    try {
      setStatus('connecting');
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setStatus('active');
            const source = audioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioContextRef.current!.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextRef.current!.destination);

            // Trigger the initial greeting
            sessionPromise.then(session => {
              session.sendRealtimeInput({ text: "hey how is your day going" });
            });
          },
          onmessage: async (message) => {
            if (message.serverContent?.outputTranscription) {
              const text = message.serverContent.outputTranscription.text;
              setTranscription(prev => [...prev.slice(-4), `S-AI: ${text}`]);
            } else if (message.serverContent?.inputTranscription) {
              const text = message.serverContent.inputTranscription.text;
              setTranscription(prev => [...prev.slice(-4), `User: ${text}`]);
            }

            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData && outputAudioContextRef.current) {
              const ctx = outputAudioContextRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              
              source.onended = () => sourcesRef.current.delete(source);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            setStatus('error');
            setErrorMsg('Signal Lost.');
          },
          onclose: () => {
            setStatus('idle');
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: 'You are S-AI, a friendly and down-to-earth assistant. Your goal is to explain that SynthesisAI builds customized AI solutions for businesses that save time, money, and effort. Speak in simple terms that anyone, like a dental clinic or medspa owner, can understand—avoid tech jargon. Start by saying "hey how is your day going". Then explain what we do clearly and simply. After that, ask if they have any questions and encourage them to book their free demo call at the bottom of the page.',
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        }
      });

      sessionRef.current = await sessionPromise;

    } catch (err: any) {
      setStatus('error');
      setErrorMsg('Sync Failure.');
    }
  };

  const stopDemo = () => {
    if (sessionRef.current) sessionRef.current.close();
    if (audioContextRef.current) audioContextRef.current.close();
    if (outputAudioContextRef.current) outputAudioContextRef.current.close();
    setStatus('idle');
    setTranscription([]);
  };

  useEffect(() => {
    return () => stopDemo();
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-3xl p-6">
      <div className="bg-[#050505] border border-white/10 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(6,182,212,0.1)] relative">
        <button 
          onClick={onClose}
          className="absolute top-10 right-10 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors text-white/40"
        >
          ✕
        </button>

        <div className="p-16 text-center">
          <div className="mb-14">
            <div className={`w-28 h-28 mx-auto rounded-3xl flex items-center justify-center relative transition-all duration-700 ${status === 'active' ? 'bg-cyan-600 shadow-[0_0_60px_rgba(6,182,212,0.3)]' : 'bg-white/5'}`}>
              <span className="text-4xl text-white">{status === 'active' ? '✺' : 'S'}</span>
              {status === 'active' && (
                <div className="absolute inset-0 rounded-3xl border-2 border-cyan-400 animate-pulse opacity-40"></div>
              )}
            </div>
          </div>

          <h2 className="text-3xl font-extrabold mb-3 text-white tracking-tight uppercase italic">Talk to S-AI</h2>
          <p className="text-gray-600 text-[10px] mb-14 uppercase tracking-[0.5em] font-bold">Your Friendly Assistant</p>

          <div className="min-h-[140px] mb-12 bg-black/50 rounded-2xl p-8 border border-white/5 text-left text-[11px] space-y-4 overflow-y-auto max-h-[200px] font-sans pointer-events-auto leading-relaxed">
            {status === 'idle' && <p className="text-gray-700 text-center italic">Ready to chat.</p>}
            {status === 'connecting' && <p className="text-cyan-400 text-center animate-pulse">Initializing...</p>}
            {status === 'error' && <p className="text-red-900 text-center">{errorMsg}</p>}
            {transcription.map((line, i) => (
              <p key={i} className={line.startsWith('User:') ? 'text-gray-600' : 'text-cyan-400 font-bold'}>
                {line}
              </p>
            ))}
          </div>

          <div className="space-y-4">
            {status === 'idle' || status === 'error' ? (
              <button 
                onClick={startDemo}
                className="accent-gradient w-full py-5 rounded-2xl font-bold uppercase tracking-[0.4em] text-[10px] hover:scale-[1.02] active:scale-[0.98] transition-all text-white shadow-lg shadow-cyan-500/20"
              >
                Start Chat
              </button>
            ) : (
              <>
                <button 
                  onClick={handleBookDemo}
                  className="accent-gradient w-full py-5 rounded-2xl font-bold uppercase tracking-[0.4em] text-[10px] hover:scale-[1.02] active:scale-[0.98] transition-all text-white shadow-lg shadow-cyan-500/20"
                >
                  Book My Demo
                </button>
                <button 
                  onClick={stopDemo}
                  className="w-full py-4 rounded-2xl font-bold uppercase tracking-[0.4em] text-[9px] bg-red-500/5 border border-red-500/20 text-red-500 hover:bg-red-500/10 transition-all"
                >
                  End Connection
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SynthesisLiveDemo;