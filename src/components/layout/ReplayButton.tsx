import React from 'react';
import { RefreshCw } from 'lucide-react';

interface ReplayButtonProps {
  onClick: () => void;
  isReplaying?: boolean;
}

export default function ReplayButton({ onClick, isReplaying = false }: ReplayButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isReplaying}
      aria-label="Replay response animation"
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-card bg-bg-secondary/40 text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-bg-secondary/60 hover:border-border-card/80 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-primary focus:ring-backbone-green/50 select-none ${
        isReplaying ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      }`}
    >
      <RefreshCw 
        size={13} 
        className={`transition-transform duration-500 ${isReplaying ? 'animate-spin' : 'group-hover:rotate-180 hover:rotate-180'}`} 
        aria-hidden="true"
      />
      <span>Replay</span>
    </button>
  );
}
