import React from 'react';
import { ChevronDown, Share2, MoreHorizontal } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-14 flex items-center justify-between px-4 bg-bg-primary text-text-primary select-none flex-shrink-0 border-b border-border-subtle/20">
      <div className="flex items-center gap-1.5 cursor-pointer hover:bg-bg-tertiary/40 px-2 py-1.5 rounded-lg transition-all duration-200 focus-within:ring-2 focus-within:ring-backbone-green/30">
        <span className="font-semibold text-lg tracking-tight">ChatGPT</span>
        <ChevronDown size={16} className="text-text-muted" />
      </div>

      <div className="flex items-center gap-2">
        <button 
          aria-label="Share chat"
          className="p-2 hover:bg-bg-tertiary/60 rounded-lg text-text-secondary hover:text-text-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-primary focus:ring-backbone-green/50"
        >
          <Share2 size={18} />
        </button>
        <button 
          aria-label="More options"
          className="p-2 hover:bg-bg-tertiary/60 rounded-lg text-text-secondary hover:text-text-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-primary focus:ring-backbone-green/50"
        >
          <MoreHorizontal size={18} />
        </button>
      </div>
    </header>
  );
}

