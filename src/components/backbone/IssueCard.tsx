import React from 'react';
import type { Issue } from '../../types/backbone';

interface IssueCardProps extends Issue {}

export default function IssueCard({ type, title, explanation, action_label }: IssueCardProps) {
  // Styling maps based on issue type
  const typeConfigs = {
    SOURCE_VERIFICATION_NEEDED: {
      borderColor: 'border-l-[#D97757]',
      textColor: 'text-[#D97757]',
      btnBorder: 'border-[#D97757]/60 hover:border-[#D97757] hover:bg-[#D97757]/10 focus:ring-[#D97757]/50',
      label: 'Source Verification Needed'
    },
    EVIDENCE_OVERREACH: {
      borderColor: 'border-l-[#E5A155]',
      textColor: 'text-[#E5A155]',
      btnBorder: 'border-[#E5A155]/60 hover:border-[#E5A155] hover:bg-[#E5A155]/10 focus:ring-[#E5A155]/50',
      label: 'Evidence Overreach'
    },
    MISSING_CONTEXT: {
      borderColor: 'border-l-[#5B8DBE]',
      textColor: 'text-[#5B8DBE]',
      btnBorder: 'border-[#5B8DBE]/60 hover:border-[#5B8DBE] hover:bg-[#5B8DBE]/10 focus:ring-[#5B8DBE]/50',
      label: 'Missing Context'
    }
  };

  const config = typeConfigs[type] || typeConfigs.SOURCE_VERIFICATION_NEEDED;

  const handleActionClick = () => {
    // Action tracking - no console log
  };

  return (
    <div className={`p-5 bg-bg-cardStart border border-border-card border-l-[3px] ${config.borderColor} rounded-r-xl shadow-sm transition-all duration-200 hover:shadow-md hover:border-border-card/80`}>
      <span className={`text-[10px] font-semibold tracking-wider uppercase ${config.textColor} block mb-1.5`}>
        {config.label}
      </span>
      <h4 className="text-text-primary text-[15px] font-semibold mb-2 select-text leading-snug">
        {title}
      </h4>
      <p className="text-text-secondary text-sm leading-relaxed mb-4 select-text">
        {explanation}
      </p>
      <button
        onClick={handleActionClick}
        aria-label={`${action_label}: ${title}`}
        className={`px-4 py-2 border text-xs font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-cardStart ${config.btnBorder} text-current hover:text-current`}
      >
        {action_label}
      </button>
    </div>
  );
}
