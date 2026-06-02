import React from 'react';
import type { ConfidenceMarker as MarkerType } from '../types/backbone';
import ConfidenceMarker from '../components/backbone/ConfidenceMarker';

export interface MergedSegment {
  text: string;
  marker?: MarkerType;
}

export function matchClaim(answer: string, markers: MarkerType[]): React.ReactNode[] {
  if (!answer) return [];
  if (!markers || markers.length === 0) return [answer];

  // Find all matches in the answer text
  interface MatchPos {
    start: number;
    end: number;
    marker: MarkerType;
  }

  const matches: MatchPos[] = [];

  for (const marker of markers) {
    const claim = marker.claim_substring;
    if (!claim) continue;

    const index = answer.indexOf(claim);
    if (index === -1) {
      // Silently skip if claim not found in answer
      continue;
    }

    matches.push({
      start: index,
      end: index + claim.length,
      marker
    });
  }

  // Sort matches by start index, non-overlapping
  matches.sort((a, b) => a.start - b.start);

  const result: React.ReactNode[] = [];
  let lastIndex = 0;

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];

    // If there is overlap with a previous match, skip it to avoid breaking text
    if (match.start < lastIndex) {
      // Silently skip overlapping matches
      continue;
    }

    // Add text before the match
    if (match.start > lastIndex) {
      result.push(answer.substring(lastIndex, match.start));
    }

    // Add the claim with the confidence pill
    const claimText = answer.substring(match.start, match.end);
    result.push(
      <span key={`claim-${i}`} className="inline-wrap">
        {claimText}
        <ConfidenceMarker 
          level={match.marker.level} 
          reason={match.marker.reason} 
          index={i}
        />
      </span>
    );

    lastIndex = match.end;
  }

  // Add remaining text
  if (lastIndex < answer.length) {
    result.push(answer.substring(lastIndex));
  }

  return result;
}
