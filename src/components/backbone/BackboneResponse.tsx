import React from 'react';
import ReasoningTrace from './ReasoningTrace';
import MainAnswer from './MainAnswer';
import AssumptionsBlock from './AssumptionsBlock';
import SelfCritiqueFooter from './SelfCritiqueFooter';
import ReplayButton from '../layout/ReplayButton';
import type { CombinedBackboneResponse } from '../../types/backbone';

interface BackboneResponseProps {
  data: CombinedBackboneResponse;
  activeStage: number;
  onReplay?: () => void;
  isReplaying?: boolean;
}

export default function BackboneResponse({ data, activeStage, onReplay, isReplaying = false }: BackboneResponseProps) {
  if (!data) return null;

  // CSS transition utility classes
  const getTransitionClass = (stageRequired: number) => {
    const isVisible = activeStage >= stageRequired;
    return `transition-all duration-[600ms] cubic-bezier(0.4, 0.0, 0.2, 1) transform ${
      isVisible 
        ? 'opacity-100 translate-y-0 pointer-events-auto' 
        : 'opacity-0 translate-y-5 pointer-events-none h-0 overflow-hidden'
    }`;
  };

  return (
    <div className="flex flex-col gap-8 text-left max-w-3xl mx-auto w-full py-6 select-text relative">
      
      {/* Replay Affordance (Only visible when pipeline is complete) */}
      {activeStage >= 5 && onReplay && (
        <div className="absolute top-2 right-0 z-10 animate-fade-in">
          <ReplayButton onClick={onReplay} isReplaying={isReplaying} />
        </div>
      )}

      {/* 1. Reasoning Trace (Stage 1) */}
      <div className={getTransitionClass(1)}>
        <ReasoningTrace steps={data.reasoning_steps} />
      </div>

      {/* 2. Main Answer (Stage 2) */}
      <div className={getTransitionClass(2)}>
        <MainAnswer 
          main_answer={data.main_answer} 
          confidence_markers={activeStage >= 5 ? data.confidence_markers : []} 
        />
      </div>

      {/* 3. Assumptions Block (Stage 4) */}
      <div className={getTransitionClass(4)}>
        <AssumptionsBlock assumptions={data.assumptions} />
      </div>

      {/* 4. Self Critique Footer (Stage 5) */}
      <div className={getTransitionClass(5)}>
        <SelfCritiqueFooter issues={data.issues} />
      </div>
    </div>
  );
}
