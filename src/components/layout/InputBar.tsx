import React from 'react';
import { Paperclip, Mic, ArrowUp } from 'lucide-react';

export default function InputBar() {
  return (
    <div className="w-full mt-auto pt-2 bg-bg-primary select-none flex flex-col items-center">
      <div className="w-full max-w-3xl flex flex-col bg-bg-secondary/40 border border-border-card/60 rounded-3xl p-1.5 opacity-70 cursor-not-allowed transition-all duration-200 hover:border-border-card/80 focus-within:border-backbone-green/30">
        <div className="flex items-center px-2 py-1">
          {/* Left Icons */}
          <button 
            disabled 
            className="p-2.5 text-text-secondary hover:text-text-primary transition-colors cursor-not-allowed rounded-lg focus:outline-none focus:ring-2 focus:ring-backbone-green/30"
            aria-label="Attach file (disabled)"
            title="Disabled in this prototype"
          >
            <Paperclip size={18} />
          </button>
          
          <button 
            disabled 
            className="p-2.5 text-text-secondary hover:text-text-primary transition-colors cursor-not-allowed mr-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-backbone-green/30"
            aria-label="Voice input (disabled)"
            title="Disabled in this prototype"
          >
            <Mic size={18} />
          </button>

          {/* Text Input */}
          <input
            type="text"
            placeholder="Message ChatGPT..."
            disabled
            className="flex-1 bg-transparent border-0 outline-none text-text-primary placeholder-text-muted text-sm md:text-base py-1.5 cursor-not-allowed"
            aria-label="Chat input (disabled in this prototype)"
          />

          {/* Send Button */}
          <button
            disabled
            className="p-2 bg-bg-tertiary text-text-muted rounded-full cursor-not-allowed ml-2 focus:outline-none focus:ring-2 focus:ring-backbone-green/30 transition-all hover:bg-bg-tertiary/80"
            aria-label="Send message (disabled)"
            title="Disabled in this prototype"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
      <p className="text-[11px] text-text-muted mt-2 text-center select-text">
        This prototype uses preset scenarios. Try selecting a prompt above.
      </p>
    </div>
  );
}
