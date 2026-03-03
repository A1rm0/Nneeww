
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <header className="h-16 bg-slate-950 border-b border-slate-900 flex items-center justify-between px-8 sticky top-0 z-10 backdrop-blur-md bg-opacity-80">
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium text-slate-400">Status: <span className="text-green-400">Live</span></span>
        <div className="h-4 w-px bg-slate-800"></div>
        <span className="text-sm font-medium text-slate-400">AI Tokens: <span className="text-pink-400">Unlimited</span></span>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 text-slate-400 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        </button>
        <div className="flex items-center space-x-2 pl-4 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-pink-500">AD</div>
          <span className="text-sm font-medium">Administrator</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
