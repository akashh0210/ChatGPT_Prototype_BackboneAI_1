import React from 'react';
import { matchClaim } from '../../lib/matchClaim';
import type { ConfidenceMarker as MarkerType } from '../../types/backbone';

interface MainAnswerProps {
  main_answer: string;
  confidence_markers: MarkerType[];
}

export default function MainAnswer({ main_answer, confidence_markers }: MainAnswerProps) {
  const renderedContent = matchClaim(main_answer, confidence_markers);

  return (
    <div className="text-text-primary text-[15px] leading-[1.65] space-y-4 font-normal select-text">
      <p>{renderedContent}</p>
    </div>
  );
}
