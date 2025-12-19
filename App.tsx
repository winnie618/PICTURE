
import React, { useState, useEffect, useCallback } from 'react';
import { GeminiService } from './services/geminiService';
import { AppState, VideoGenerationConfig } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import UploadZone from './components/UploadZone';
import GenerationStatus from './components/GenerationStatus';
import VideoResult from './components/VideoResult';

const App: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean>(false);
  const [checkingKey, setCheckingKey] = useState(true);
  const [state, setState] = useState<AppState>({
    image: null,
    videoUrl: null,
    status: 'idle',
    progress: 0,
    error: null,
  });
  const [config, setConfig] = useState<VideoGenerationConfig>({
    aspectRatio: '16:9',
    resolution: '720p',
  });
  const [statusMessage, setStatusMessage] = useState<string>('');

  useEffect(() => {
    const checkKey = async () => {
      try {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } catch (err) {
        console.error("Error checking API key status", err);
      } finally {
        setCheckingKey(false);
      }
    };
    checkKey();
  }, []);

  const handleOpenKeySelector = async () => {
    try {
      await window.aistudio.openSelectKey();
      // Assume success as per instructions to avoid race conditions
      setHasKey(true);
    } catch (err) {
      console.error("Failed to open key selector", err);
    }
  };

  const handleImageUpload = (base64: string) => {
    setState(prev => ({ ...prev, image: base64, videoUrl: null, status: 'idle', error: null }));
  };

  const handleAnimate = async () => {
    if (!state.image) return;

    setState(prev => ({ ...prev, status: 'processing', error: null }));
    setStatusMessage("Starting AI engine...");

    const prompt = `Based on the character in the uploaded picture, ensure that the facial features, age, skin color, hairstyle, and expression are completely consistent. The identity of the original character remains unchanged, and the background environment remains unchanged. The animation sequence: First, the three children play happily together, and then they transition into a synchronized dance in front of the television.`;

    try {
      const videoUrl = await GeminiService.generateVeoVideo(
        state.image,
        prompt,
        config,
        (msg) => setStatusMessage(msg)
      );
      setState(prev => ({ ...prev, videoUrl, status: 'done' }));
    } catch (err: any) {
      const errorMessage = err.message || "An unexpected error occurred during generation.";
      setState(prev => ({ ...prev, status: 'error', error: errorMessage }));
      
      if (errorMessage.includes("Requested entity was not found")) {
        setHasKey(false); // Force re-selection
      }
    }
  };

  const reset = () => {
    setState({
      image: null,
      videoUrl: null,
      status: 'idle',
      progress: 0,
      error: null,
    });
  };

  if (checkingKey) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="animate-pulse text-indigo-400">Loading experience...</div>
      </div>
    );
  }

  if (!hasKey) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4 text-center">
        <div className="max-w-md w-full p-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl">
          <div className="mb-6 flex justify-center">
            <div className="p-4 bg-indigo-500/10 rounded-full">
              <svg className="w-12 h-12 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-4">Authentication Required</h1>
          <p className="text-slate-400 mb-8">
            To generate high-quality videos with Veo, you need to select a valid API key from a paid GCP project.
            <br />
            <a 
              href="https://ai.google.dev/gemini-api/docs/billing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 underline mt-2 inline-block"
            >
              Learn more about billing
            </a>
          </p>
          <button
            onClick={handleOpenKeySelector}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
          >
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12 max-w-5xl">
        {state.status === 'idle' && !state.image && <Hero />}

        <div className="space-y-8">
          {!state.videoUrl && state.status !== 'processing' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1 w-full">
                  <UploadZone 
                    onUpload={handleImageUpload} 
                    currentImage={state.image} 
                  />
                </div>
                
                {state.image && (
                  <div className="w-full md:w-80 space-y-6">
                    <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Settings</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs text-slate-500 mb-2 block">Aspect Ratio</label>
                          <div className="grid grid-cols-2 gap-2">
                            {(['16:9', '9:16'] as const).map(ratio => (
                              <button
                                key={ratio}
                                onClick={() => setConfig(c => ({ ...c, aspectRatio: ratio }))}
                                className={`py-2 rounded-lg text-sm font-medium border transition-all ${
                                  config.aspectRatio === ratio 
                                  ? 'bg-indigo-600 border-indigo-500 text-white' 
                                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
                                }`}
                              >
                                {ratio}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="text-xs text-slate-500 mb-2 block">Resolution</label>
                          <div className="grid grid-cols-2 gap-2">
                            {(['720p', '1080p'] as const).map(res => (
                              <button
                                key={res}
                                onClick={() => setConfig(c => ({ ...c, resolution: res }))}
                                className={`py-2 rounded-lg text-sm font-medium border transition-all ${
                                  config.resolution === res 
                                  ? 'bg-indigo-600 border-indigo-500 text-white' 
                                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
                                }`}
                              >
                                {res}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleAnimate}
                      className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Animate Character
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {state.status === 'processing' && (
            <GenerationStatus message={statusMessage} />
          )}

          {state.status === 'done' && state.videoUrl && (
            <VideoResult 
              videoUrl={state.videoUrl} 
              onReset={reset} 
              aspectRatio={config.aspectRatio}
            />
          )}

          {state.status === 'error' && (
            <div className="bg-red-500/10 border border-red-500/50 rounded-2xl p-6 text-center">
              <div className="text-red-400 font-medium mb-4 flex items-center justify-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {state.error}
              </div>
              <button 
                onClick={reset}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="py-8 border-t border-slate-900 bg-slate-950">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          Powered by Google Veo-3.1 & Gemini API
        </div>
      </footer>
    </div>
  );
};

export default App;
