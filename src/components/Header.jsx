import React from 'react';

const Header = ({ onMenuClick, searchTerm = '', onSearchChange = () => {} }) => {
  return (
    <header className="flex items-center justify-between border-b border-slate-200/40 bg-white/80 px-6 py-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-4">
        <button 
          className="text-slate-600 focus:outline-none lg:hidden"
          onClick={onMenuClick}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
        
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-32 rounded-2xl border border-transparent bg-slate-100/80 pl-10 pr-4 py-2 text-slate-700 transition focus:border-indigo-500 focus:bg-white focus:outline-none sm:w-64"
            placeholder="Search anything"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button className="hidden rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100 sm:block">
          Create report
        </button>
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
          <div className="text-right text-xs">
            <p className="font-semibold text-slate-700">Admin</p>
            <p className="text-slate-400">Super access</p>
          </div>
          <img
            className="h-10 w-10 rounded-2xl object-cover"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
            alt="Admin"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;