
import React from 'react';

interface Props {
  videoUrl: string;
  onReset: () => void;
  aspectRatio: '16:9' | '9:16';
}

const VideoResult: React.FC<Props> = ({ videoUrl, onReset, aspectRatio }) => {
  return (
    <div className="space-y-6">
      <div className={`bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-slate-800 relative ${aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16] max-w-sm mx-auto'}`}>
        <video 
          src={videoUrl} 
          className="w-full h-full" 
          controls 
          autoPlay 
          loop
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a 
          href={videoUrl} 
          download="veo-animation.mp4"
          className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-200 transition-colors shadow-lg flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Video
        </a>
        <button 
          onClick={onReset}
          className="w-full sm:w-auto px-8 py-4 bg-slate-800 text-white font-bold rounded-2xl hover:bg-slate-700 transition-colors border border-slate-700"
        >
          Create New Animation
        </button>
      </div>

      <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 text-center">
        <p className="text-sm text-indigo-300">
          ✨ Your animation is ready! Character features and background have been preserved.
        </p>
      </div>
    </div>
  );
};

export default VideoResult;
