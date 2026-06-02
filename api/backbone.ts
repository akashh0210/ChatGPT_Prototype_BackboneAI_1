export const config = {
  runtime: 'edge',
};

// Simple helper to parse the SSE lines from LLM stream
class StreamParser {
  private buffer = '';
  private sentReasoning = false;
  private sentAssumptions = false;
  private mainAnswerStarted = false;
  private mainAnswerIndex = 0;
  private lastSentIndex = 0;
  private fullMainAnswer = '';

  constructor(
    private onReasoning: (steps: string[]) => void,
    private onAnswerChunk: (chunk: string) => void,
    private onAssumptions: (assumptions: string[]) => void
  ) {}

  append(chunk: string) {
    this.buffer += chunk;
    this.parse();
  }

  private parse() {
    // 1. Extract reasoning_steps
    if (!this.sentReasoning) {
      const match = this.buffer.match(/"reasoning_steps"\s*:\s*\[([\s\S]*?)\]/);
      if (match) {
        try {
          const steps = JSON.parse(`[${match[1]}]`);
          this.onReasoning(steps);
          this.sentReasoning = true;
        } catch (e) {
          // Wait for full array
        }
      }
    }

    // 2. Stream main_answer
    if (this.sentReasoning && !this.sentAssumptions) {
      if (!this.mainAnswerStarted) {
        const index = this.buffer.indexOf('"main_answer"');
        if (index !== -1) {
          const colonIndex = this.buffer.indexOf(':', index);
          if (colonIndex !== -1) {
            const startQuoteIndex = this.buffer.indexOf('"', colonIndex);
            if (startQuoteIndex !== -1) {
              this.mainAnswerStarted = true;
              this.mainAnswerIndex = startQuoteIndex + 1;
              this.lastSentIndex = this.mainAnswerIndex;
            }
          }
        }
      }

      if (this.mainAnswerStarted) {
        let i = this.lastSentIndex;
        let escaped = false;
        let chunkToSend = '';

        while (i < this.buffer.length) {
          const char = this.buffer[i];
          if (escaped) {
            chunkToSend += char;
            escaped = false;
          } else if (char === '\\') {
            escaped = true;
          } else if (char === '"') {
            // Found closing quote for main_answer
            this.fullMainAnswer += chunkToSend;
            this.onAnswerChunk(chunkToSend);
            this.lastSentIndex = i + 1;
            this.mainAnswerStarted = false;
            break;
          } else {
            chunkToSend += char;
          }
          i++;
        }

        if (this.mainAnswerStarted && chunkToSend.length > 0) {
          this.fullMainAnswer += chunkToSend;
          this.onAnswerChunk(chunkToSend);
          this.lastSentIndex = i;
        }
      }
    }

    // 3. Extract assumptions
    if (this.sentReasoning && !this.sentAssumptions) {
      const match = this.buffer.match(/"assumptions"\s*:\s*\[([\s\S]*?)\]/);
      if (match) {
        try {
          const assumptions = JSON.parse(`[${match[1]}]`);
          this.onAssumptions(assumptions);
          this.sentAssumptions = true;
        } catch (e) {
          // Wait for full array
        }
      }
    }
  }

  public getParsedData() {
    try {
      // Find outer boundary of JSON to parse complete generator response
      const start = this.buffer.indexOf('{');
      const end = this.buffer.lastIndexOf('}');
      if (start !== -1 && end !== -1 && end > start) {
        const jsonStr = this.buffer.substring(start, end + 1);
        return JSON.parse(jsonStr);
      }
    } catch (e) {
      console.error('Error parsing full generator data:', e);
    }
    return null;
  }
}

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'GROQ_API_KEY environment variable is not configured' }), { status: 500 });
  }

  try {
    const { promptId, promptText } = await req.json();

    const generatorSystemPrompt = `You are ChatGPT, a helpful AI assistant. For each user question, produce a response in the following JSON structure:

{
  "reasoning_steps": [
    "Step 1: brief description of what you considered first",
    "Step 2: brief description of the next consideration",
    "Step 3: brief description of the final consideration"
  ],
  "main_answer": "Your full answer here, written as natural prose. Aim for 100-180 words. Make specific claims where appropriate.",
  "assumptions": [
    "An assumption you made about the user's context (e.g., 'Assumes post-2020 data')",
    "Another assumption you made (e.g., 'Assumes general knowledge workers, not specific roles')"
  ]
}

Reasoning steps should be concise — what process you used to arrive at the answer.
Main answer should sound natural and confident, like a normal ChatGPT response. Do not hedge.
Assumptions should name the implicit context you assumed. Aim for 2 assumptions per response.

Return ONLY the JSON object. No surrounding text.`;

    // Initialize SSE streaming response to client
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const sendSSE = (event: string, data: any) => {
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
        };

        try {
          // 1. Generation Pass
          const genResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: 'llama-3.3-70b-versatile',
              messages: [
                { role: 'system', content: generatorSystemPrompt },
                { role: 'user', content: promptText }
              ],
              response_format: { type: 'json_object' },
              temperature: 0.2,
              stream: true,
            })
          });

          if (!genResponse.ok) {
            const errBody = await genResponse.text();
            throw new Error(`Groq Generator API Error: ${genResponse.statusText} (${genResponse.status}) - ${errBody}`);
          }

          const reader = genResponse.body?.getReader();
          if (!reader) {
            throw new Error('Failed to get stream reader from Groq Generator');
          }

          const parser = new StreamParser(
            (steps) => sendSSE('reasoning', steps),
            (chunk) => sendSSE('answer_chunk', chunk),
            (assumptions) => sendSSE('assumptions', assumptions)
          );

          const decoder = new TextDecoder();
          let done = false;
          let buffer = '';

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
                if (cleanLine.startsWith('data: ')) {
                  const dataStr = cleanLine.substring(6);
                  if (dataStr === '[DONE]') break;
                  try {
                    const parsed = JSON.parse(dataStr);
                    const token = parsed.choices?.[0]?.delta?.content || '';
                    if (token) {
                      parser.append(token);
                    }
                  } catch (e) {
                    // Ignore malformed SSE lines
                  }
                }
              }
            }
          }

          // Complete any final leftovers in buffer
          if (buffer) {
            try {
              if (buffer.startsWith('data: ')) {
                const dataStr = buffer.substring(6);
                if (dataStr !== '[DONE]') {
                  const parsed = JSON.parse(dataStr);
                  const token = parsed.choices?.[0]?.delta?.content || '';
                  if (token) parser.append(token);
                }
              }
            } catch (e) {}
          }

          const fullGenData = parser.getParsedData();
          if (!fullGenData || !fullGenData.main_answer) {
            throw new Error('Failed to capture complete generator output JSON');
          }

          // 2. Evaluation Pass
          const evaluatorSystemPrompt = `You are an evaluation model whose job is to critique an AI-generated response and identify weaknesses the user should be aware of. You are NOT the same model that wrote the response — you are an independent evaluator.

You will receive an AI response in JSON format with reasoning, a main answer, and assumptions. Your job:

1. Identify 3 specific claims in the main answer and assign each a confidence level:
   - HIGH: well-supported, consistent across sources, robust claim
   - MEDIUM: plausible but with caveats — methodology varies, context-dependent, etc.
   - UNVERIFIED: cannot confirm in training data, specific figures that may be fabricated, overreaching conclusions

2. For each confidence marker, write a SHORT REASON (one sentence) explaining why you assigned that level.

3. Identify exactly 3 issues with the response. Each issue must be one of three types:
   - SOURCE_VERIFICATION_NEEDED: specific facts, citations, or numbers that cannot be confirmed
   - EVIDENCE_OVERREACH: a conclusion stronger than the evidence supports
   - MISSING_CONTEXT: an important caveat, condition, or nuance the response omits

Return ONLY the following JSON structure:

{
  "confidence_markers": [
    {
      "claim_substring": "exact substring from the main_answer text — must appear verbatim",
      "level": "UNVERIFIED | MEDIUM | HIGH",
      "reason": "one-sentence explanation"
    }
  ],
  "issues": [
    {
      "type": "SOURCE_VERIFICATION_NEEDED | EVIDENCE_OVERREACH | MISSING_CONTEXT",
      "title": "Bold one-line title of the issue",
      "explanation": "1-2 sentences explaining why this is flagged",
      "action_label": "Search for source | Show the original evidence | What context is missing?"
    }
  ]
}

Return ONLY the JSON object. No surrounding text.`;

          const evalResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              model: 'llama-3.1-8b-instant',
              messages: [
                { role: 'system', content: evaluatorSystemPrompt },
                { role: 'user', content: JSON.stringify(fullGenData) }
              ],
              response_format: { type: 'json_object' },
              temperature: 0.1,
            })
          });

          if (!evalResponse.ok) {
            const errBody = await evalResponse.text();
            throw new Error(`Groq Evaluator API Error: ${evalResponse.statusText} (${evalResponse.status}) - ${errBody}`);
          }

          const evalText = await evalResponse.text();
          const evalResult = JSON.parse(evalText);
          const evalContent = JSON.parse(evalResult.choices?.[0]?.message?.content || '{}');

          // Send evaluation package
          sendSSE('evaluation', evalContent);
          sendSSE('done', {});
          controller.close();
        } catch (error: any) {
          console.error('Streaming backend error:', error);
          sendSSE('error', { message: error.message || 'Internal pipeline error' });
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (err: any) {
    console.error('Edge handler parsing error:', err);
    return new Response(JSON.stringify({ error: err.message || 'Malformed request body' }), { status: 400 });
  }
}
