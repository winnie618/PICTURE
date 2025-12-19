
import React from 'react';

interface Props {
  message: string;
}

const GenerationStatus: React.FC<Props> = ({ message }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center shadow-xl flex flex-col items-center justify-center gap-8">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
        <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
           <svg className="w-8 h-8 text-indigo-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
           </svg>
        </div>
      </div>
      
      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-white">Animating your memory...</h2>
        <p className="text-slate-400 max-w-sm mx-auto">
          {message || "We're processing your request using advanced AI models."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-lg mt-4">
        {[
          "Extracting characters",
          "Generating motion path",
          "Rendering 1080p frames"
        ].map((step, i) => (
          <div key={i} className="px-4 py-2 bg-slate-800/50 rounded-xl text-xs text-slate-500 flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${i === 1 ? 'bg-indigo-500 animate-pulse' : 'bg-slate-700'}`}></div>
            {step}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenerationStatus;
