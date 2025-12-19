
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="text-center mb-16 space-y-6">
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
        Bring Your Photos <br /> To Life
      </h1>
      <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
        Upload a picture and watch as the characters step into a new world of movement. 
        Powered by high-fidelity video generation.
      </p>
      <div className="flex justify-center gap-4">
        <div className="px-4 py-2 bg-indigo-500/10 rounded-full border border-indigo-500/20 text-indigo-400 text-sm font-medium">
          Character Consistency
        </div>
        <div className="px-4 py-2 bg-purple-500/10 rounded-full border border-purple-500/20 text-purple-400 text-sm font-medium">
          1080p Quality
        </div>
      </div>
    </div>
  );
};

export default Hero;
