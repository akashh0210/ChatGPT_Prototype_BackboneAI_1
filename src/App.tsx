import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import ChatArea from './components/layout/ChatArea';
import PresetPrompts from './components/layout/PresetPrompts';
import InputBar from './components/layout/InputBar';
import UserMessage from './components/layout/UserMessage';
import BackboneResponse from './components/backbone/BackboneResponse';
import LoadingDots from './components/layout/LoadingDots';
import useBackboneStream from './hooks/useBackboneStream';
import useSequentialReveal from './hooks/useSequentialReveal';
import type { PresetPrompt } from './data/presets';
import type { CombinedBackboneResponse } from './types/backbone';

function App() {
  const [selectedPreset, setSelectedPreset] = useState<PresetPrompt | null>(null);
  const [cache, setCache] = useState<Record<string, CombinedBackboneResponse>>({});
  const [staticResponse, setStaticResponse] = useState<CombinedBackboneResponse | null>(null);
  const [isCachedDelivery, setIsCachedDelivery] = useState(false);
  const [isReplaying, setIsReplaying] = useState(false);

  const { state: streamState, startStream, resetStream } = useBackboneStream();

  const { activeStage, triggerReplay, showReasoning, showAnswer, showAssumptions, showMarkers, showCritique } = useSequentialReveal({
    streamStage: streamState.stage,
    isLoading: streamState.isLoading,
    isCachedDelivery,
  });

  const handlePresetClick = async (preset: PresetPrompt) => {
    setSelectedPreset(preset);
    setStaticResponse(null);
    setIsCachedDelivery(false);
    resetStream();

    if (cache[preset.id]) {
      // Deliver from cache — trigger the sequential reveal animation
      setStaticResponse(cache[preset.id]);
      setIsCachedDelivery(true);
    } else {
      await startStream(preset.id, preset.prompt);
    }
  };

  // Cache successful live responses in memory
  useEffect(() => {
    if (selectedPreset && streamState.stage === 6 && !streamState.isLoading && !streamState.error) {
      const responseData: CombinedBackboneResponse = {
        reasoning_steps: streamState.reasoning_steps,
        main_answer: streamState.main_answer,
        assumptions: streamState.assumptions,
        confidence_markers: streamState.confidence_markers,
        issues: streamState.issues,
      };
      setCache((prev) => ({
        ...prev,
        [selectedPreset.id]: responseData,
      }));
    }
  }, [streamState.stage, streamState.isLoading, streamState.error, selectedPreset]);

  // Reset isCachedDelivery flag after reveal starts
  useEffect(() => {
    if (isCachedDelivery && activeStage >= 1) {
      setIsCachedDelivery(false);
    }
  }, [isCachedDelivery, activeStage]);

  const handleReset = () => {
    setSelectedPreset(null);
    setStaticResponse(null);
    setIsCachedDelivery(false);
    setIsReplaying(false);
    resetStream();
  };

  const handleRetry = () => {
    if (selectedPreset) {
      setStaticResponse(null);
      setIsCachedDelivery(false);
      resetStream();
      startStream(selectedPreset.id, selectedPreset.prompt);
    }
  };

  const handleReplay = useCallback(() => {
    setIsReplaying(true);
    const cleanup = triggerReplay();
    // Reset isReplaying after the animation completes (~3.6s)
    setTimeout(() => setIsReplaying(false), 4000);
    return cleanup;
  }, [triggerReplay]);

  // Determine current display data
  const isStreaming = !!(selectedPreset && !staticResponse && streamState.isLoading);
  const hasError = !!(selectedPreset && !staticResponse && streamState.error);

  const currentResponseData: CombinedBackboneResponse | null = staticResponse
    ? staticResponse
    : selectedPreset && streamState.stage >= 1
    ? {
        reasoning_steps: streamState.reasoning_steps,
        main_answer: streamState.main_answer,
        assumptions: streamState.assumptions,
        confidence_markers: streamState.confidence_markers,
        issues: streamState.issues,
      }
    : null;

  return (
    <div className="flex h-screen w-screen bg-bg-primary text-text-primary overflow-hidden font-sans">
      {/* Sidebar */}
      <Sidebar onNewChat={handleReset} />

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* Header */}
        <Header />

        {/* Chat / Messages Area */}
        <ChatArea>
          <div className="flex flex-col h-full justify-between">
            {!selectedPreset ? (
              // Welcome State
              <div className="flex-1 flex flex-col justify-center py-10">
                <div className="text-center max-w-lg mx-auto mb-4">
                  <h1 className="text-4xl font-semibold mb-3 tracking-tight text-text-primary">
                    How can I help you today?
                  </h1>
                  <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                    Select a curated scenario below to test the Backbone calibration layer. Each scenario demonstrates how Backbone surfaces reasoning, confidence markers, assumptions, and self-critique.
                  </p>
                </div>
                <PresetPrompts 
                  onPresetClick={handlePresetClick} 
                  activePresetId={selectedPreset?.id}
                  disabled={isStreaming}
                  isLoading={isStreaming}
                />
              </div>
            ) : (
              // Conversation State
              <div className="flex-1 flex flex-col overflow-y-auto pt-4 pb-6 custom-scrollbar scroll-smooth">
                {/* Breadcrumb */}
                <div className="flex justify-between items-center mb-6 border-b border-border-card/25 pb-4 select-none">
                  <span className="text-xs text-text-muted">
                    Backbone Pipeline Simulator
                    {staticResponse && activeStage >= 6 && (
                      <span className="ml-2 px-1.5 py-0.5 bg-backbone-green/10 text-backbone-green text-[10px] font-medium rounded border border-backbone-green/20">
                        Cached
                      </span>
                    )}
                  </span>
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold text-backbone-green hover:underline focus:outline-none focus:ring-2 focus:ring-backbone-green/50 rounded px-2 py-1 disabled:opacity-50 transition-colors"
                    disabled={isStreaming}
                    aria-label="Try another scenario"
                  >
                    ← Try another scenario
                  </button>
                </div>

                {/* User Prompt Message */}
                <UserMessage text={selectedPreset.prompt} />

                {/* Loading state — Stage 0 */}
                {isStreaming && streamState.stage === 0 && (
                  <div className="mt-4">
                    <LoadingDots />
                  </div>
                )}

                {/* Error State */}
                {hasError && (
                  <div className="my-6 p-5 border border-backbone-unverified/30 bg-backbone-unverified/10 rounded-xl text-left animate-fade-in">
                    <h4 className="text-sm font-semibold text-backbone-unverified mb-2">
                      Pipeline Error
                    </h4>
                    <p className="text-xs text-text-secondary mb-4 leading-relaxed font-mono">
                      {streamState.error}
                    </p>
                    <button
                      onClick={handleRetry}
                      className="px-4 py-2 bg-backbone-unverified text-white text-xs font-medium rounded-lg hover:bg-backbone-unverified/90 transition-colors focus:outline-none focus:ring-2 focus:ring-backbone-unverified/50"
                      aria-label="Retry pipeline"
                    >
                      Retry Pipeline
                    </button>
                  </div>
                )}

                {/* Live Backbone Response with sequential stages */}
                {currentResponseData && (
                  <BackboneResponse
                    data={currentResponseData}
                    activeStage={activeStage}
                    onReplay={handleReplay}
                    isReplaying={isReplaying}
                  />
                )}
              </div>
            )}

            {/* Input Bar */}
            <InputBar />
          </div>
        </ChatArea>
      </div>
    </div>
  );
}

export default App;
