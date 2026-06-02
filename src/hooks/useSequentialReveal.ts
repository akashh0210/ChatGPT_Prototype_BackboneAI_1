import { useState, useEffect, useCallback } from 'react';
import useReducedMotion from './useReducedMotion';

interface UseSequentialRevealProps {
  streamStage: number;
  isLoading: boolean;
  isCachedDelivery?: boolean;
}

export default function useSequentialReveal({ streamStage, isLoading, isCachedDelivery = false }: UseSequentialRevealProps) {
  const reducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  // Synchronize stage transitions based on streaming progress
  useEffect(() => {
    if (isLoading && streamStage === 0) {
      setActiveStage(0);
    } else if (streamStage > activeStage) {
      if (reducedMotion) {
        setActiveStage(streamStage);
      } else {
        // Normal sequential reveal driven by API stream stages
        setActiveStage(streamStage);
      }
    }
  }, [streamStage, isLoading, activeStage, reducedMotion]);

  // Trigger a full replay animation from memory (cached data)
  const triggerReplay = useCallback(() => {
    if (reducedMotion) {
      setActiveStage(6);
      return;
    }

    setActiveStage(0);

    // Run timed transitions to simulate streaming reveal
    const sequence = [
      { stage: 1, delay: 500 },  // Reasoning trace
      { stage: 2, delay: 1200 }, // Main answer prose
      { stage: 4, delay: 2400 }, // Assumptions
      { stage: 5, delay: 3000 }, // Confidence markers + critique
      { stage: 6, delay: 3600 }  // Complete
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];
    sequence.forEach(({ stage, delay }) => {
      const t = setTimeout(() => {
        setActiveStage(stage);
      }, delay);
      timers.push(t);
    });

    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  // When a cached response is delivered immediately, run the reveal sequence automatically
  useEffect(() => {
    if (isCachedDelivery) {
      const cleanup = triggerReplay();
      return cleanup;
    }
  }, [isCachedDelivery, triggerReplay]);

  return {
    activeStage,
    triggerReplay,
    showReasoning: activeStage >= 1,
    showAnswer: activeStage >= 2,
    showAssumptions: activeStage >= 4,
    showMarkers: activeStage >= 5,
    showCritique: activeStage >= 5
  };
}
