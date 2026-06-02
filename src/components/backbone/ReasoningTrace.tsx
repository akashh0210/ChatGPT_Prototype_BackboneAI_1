import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ReasoningTraceProps {
  steps: string[];
}

export default function ReasoningTrace({ steps }: ReasoningTraceProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!steps || steps.length === 0) return null;

  const handleToggle = () => setIsExpanded(!isExpanded);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  return (
    <div className="bg-gradient-to-b from-bg-cardStart to-bg-cardEnd border border-border-card rounded-xl shadow-md p-5 transition-all duration-200 hover:border-border-card/80 hover:shadow-lg">
      <button 
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className="w-full flex items-center justify-between cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-cardStart focus:ring-backbone-green/50 rounded px-2 py-1.5 transition-all"
        aria-label={isExpanded ? "Hide reasoning steps" : "Show reasoning steps"}
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-2">
          {/* Green dot accent */}
          <span className="w-1.5 h-1.5 rounded-full bg-backbone-green"></span>
          <span className="text-sm font-semibold text-backbone-green tracking-wide">
            How I'm thinking about this →
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-text-secondary group-hover:text-text-primary transition-colors">
          <span>{isExpanded ? 'hide reasoning' : 'show reasoning'}</span>
          <span className="transition-transform duration-200">
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </span>
        </div>
      </button>

      {isExpanded && (
        <ol className="mt-4 space-y-3 pl-1 border-t border-border-card/40 pt-4 animate-fade-in">
          {steps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3.5 text-sm leading-relaxed text-text-secondary hover:text-text-primary transition-colors">
              <span className="w-5 h-5 rounded-full bg-backbone-green/10 text-backbone-green border border-backbone-green/30 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span className="flex-1 select-text">{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
