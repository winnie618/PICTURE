
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-900">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Veo<span className="text-indigo-500">Animator</span></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-slate-400 hover:text-white transition-colors">How it works</a>
          <a href="#" className="text-slate-400 hover:text-white transition-colors">Community</a>
          <button 
            onClick={() => window.aistudio.openSelectKey()}
            className="px-5 py-2 rounded-full bg-slate-800 text-sm font-medium hover:bg-slate-700 transition-colors"
          >
            Update Key
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
