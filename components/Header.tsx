import React from 'react';
import { Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-6xl">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
            <Sparkles className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              FitCheck AI
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide">VIRTUAL DRESSING ROOM</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <span className="hover:text-white transition-colors cursor-pointer">How it works</span>
          <a 
            href="https://ai.google.dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Powered by Gemini
          </a>
        </nav>
      </div>
    </header>
  );
};
