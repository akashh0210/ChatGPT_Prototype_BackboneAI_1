import React, { useState } from 'react';

interface ConfidenceMarkerProps {
  level: 'HIGH' | 'MEDIUM' | 'UNVERIFIED';
  reason: string;
  index?: number;
}

export default function ConfidenceMarker({ level, reason, index = 0 }: ConfidenceMarkerProps) {
  const [isFocused, setIsFocused] = useState(false);

  // Styling maps based on level
  const styles = {
    UNVERIFIED: {
      bg: 'bg-backbone-unverified/20',
      border: 'border-backbone-unverified/40',
      text: 'text-backbone-unverified',
    },
    MEDIUM: {
      bg: 'bg-backbone-medium/20',
      border: 'border-backbone-medium/40',
      text: 'text-backbone-medium',
    },
    HIGH: {
      bg: 'bg-backbone-green/20',
      border: 'border-backbone-green/40',
      text: 'text-backbone-green',
    }
  };

  const activeStyle = styles[level] || styles.HIGH;
  
  // Calculate staggered delay: 250ms per pill
  const animationDelay = `${index * 250}ms`;

  return (
    <span 
      className="relative group inline-block mx-1 align-middle select-none opacity-0 animate-scale-up"
      style={{ animationDelay }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      tabIndex={0}
      role="tooltip"
      aria-label={`${level} confidence: ${reason}`}
    >
      <span
        className={`inline-flex items-center justify-center px-2 py-0.5 border rounded-full text-[10px] font-semibold tracking-wider uppercase leading-none transition-all duration-150 ${activeStyle.bg} ${activeStyle.border} ${activeStyle.text} focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-offset-bg-primary focus:ring-current`}
      >
        {level}
      </span>
      
      {/* Tooltip */}
      <span className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 scale-90 opacity-0 transition-all duration-200 origin-bottom bg-bg-secondary text-text-primary border border-border-card text-xs rounded-lg p-2.5 shadow-xl z-50 leading-normal ${
        isFocused || 'group-hover:scale-100 group-hover:opacity-100'
      } ${isFocused ? 'scale-100 opacity-100' : ''}`}>
        <span className="font-semibold block mb-0.5 text-text-secondary uppercase text-[9px] tracking-wider">
          Evaluator Critique:
        </span>
        {reason}
        {/* Tooltip Arrow */}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-bg-secondary"></span>
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-border-card -z-10 mt-[1px]"></span>
      </span>
    </span>
  );
}
