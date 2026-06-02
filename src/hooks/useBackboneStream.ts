import { useState, useCallback } from 'react';
import type { CombinedBackboneResponse, ConfidenceMarker, Issue } from '../types/backbone';

export interface StreamState {
  stage: number;
  reasoning_steps: string[];
  main_answer: string;
  assumptions: string[];
  confidence_markers: ConfidenceMarker[];
  issues: Issue[];
  error: string | null;
  isLoading: boolean;
}

const initialStreamState: StreamState = {
  stage: 0,
  reasoning_steps: [],
  main_answer: '',
  assumptions: [],
  confidence_markers: [],
  issues: [],
  error: null,
  isLoading: false,
};

export default function useBackboneStream() {
  const [state, setState] = useState<StreamState>(initialStreamState);

  const resetStream = useCallback(() => {
    setState(initialStreamState);
  }, []);

  const startStream = useCallback(async (promptId: string, promptText: string) => {
    setState({
      ...initialStreamState,
      isLoading: true,
      stage: 0,
    });

    try {
      const response = await fetch('/api/backbone', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ promptId, promptText }),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `Server responded with ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('Failed to load response stream reader');
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let done = false;

      // Temporary local accumulators
      let reasoningSteps: string[] = [];
      let mainAnswer = '';
      let assumptions: string[] = [];
      let markers: ConfidenceMarker[] = [];
      let issues: Issue[] = [];

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const text = decoder.decode(value);
          buffer += text;
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            const cleanLine = line.trim();
            if (!cleanLine) continue;

            if (cleanLine.startsWith('event: ')) {
              // We'll read the event name but parse data on the next line
              continue;
            }

            if (cleanLine.startsWith('data: ')) {
              const rawData = cleanLine.substring(6);
              try {
                // Find event type by checking recent lines or context
                // Or let's inspect the keys to know what data it is
                const data = JSON.parse(rawData);

                if (Array.isArray(data)) {
                  // Could be reasoning_steps or assumptions
                  // Let's distinguish based on stage/presence
                  if (reasoningSteps.length === 0) {
                    reasoningSteps = data;
                    setState(prev => ({
                      ...prev,
                      reasoning_steps: data,
                      stage: 1,
                    }));
                  } else {
                    assumptions = data;
                    setState(prev => ({
                      ...prev,
                      assumptions: data,
                      stage: 4,
                    }));
                  }
                } else if (typeof data === 'string') {
                  // answer_chunk
                  mainAnswer += data;
                  setState(prev => ({
                    ...prev,
                    main_answer: mainAnswer,
                    stage: 2,
                  }));
                } else if (data && (data.confidence_markers || data.issues)) {
                  // evaluation package
                  markers = data.confidence_markers || [];
                  issues = data.issues || [];
                  setState(prev => ({
                    ...prev,
                    confidence_markers: markers,
                    issues: issues,
                    stage: 5,
                  }));
                } else if (rawData === '{}') {
                  // done
                  setState(prev => ({
                    ...prev,
                    stage: 6,
                    isLoading: false,
                  }));
                }
              } catch (e) {
                // Ignore partial JSON parsing errors
              }
            }
          }
        }
      }
    } catch (err: any) {
      console.error('Error reading backbone stream:', err);
      setState(prev => ({
        ...prev,
        error: err.message || 'Unable to connect to backbone service.',
        isLoading: false,
      }));
    }
  }, []);

  return {
    state,
    startStream,
    resetStream,
  };
}
