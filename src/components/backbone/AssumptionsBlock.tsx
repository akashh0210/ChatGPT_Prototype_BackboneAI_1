import React from 'react';
import { Pencil } from 'lucide-react';

interface AssumptionsBlockProps {
  assumptions: string[];
}

export default function AssumptionsBlock({ assumptions }: AssumptionsBlockProps) {
  if (!assumptions || assumptions.length === 0) return null;

  const handleEditClick = (assumption: string, idx: number) => {
    // Action: assumption editing would be implemented here
  };

  return (
    <div className="bg-gradient-to-b from-bg-cardStart to-bg-cardEnd border border-border-card rounded-xl shadow-md p-5 transition-all duration-200">
      <div className="flex items-center gap-2 mb-4">
        {/* Green dot accent */}
        <span className="w-1.5 h-1.5 rounded-full bg-backbone-green"></span>
        <span className="text-sm font-semibold text-backbone-green tracking-wide">
          Assumptions I made:
        </span>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {assumptions.map((assumption, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 px-3.5 py-1.5 border border-border-card bg-bg-primary/30 rounded-lg text-xs md:text-sm text-text-secondary select-text hover:border-border-card/85 hover:bg-bg-primary/50 transition-all duration-150"
          >
            <span>{assumption}</span>
            <button
              onClick={() => handleEditClick(assumption, idx)}
              className="text-text-muted hover:text-text-primary p-0.5 rounded transition-colors focus:outline-none focus:ring-1 focus:ring-backbone-green/50"
              aria-label={`Edit assumption: ${assumption}`}
            >
              <Pencil size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
