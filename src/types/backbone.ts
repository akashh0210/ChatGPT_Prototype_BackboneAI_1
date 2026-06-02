export interface BackboneRequest {
  promptId: string;
  promptText: string;
}

export interface GenerationResponse {
  reasoning_steps: string[];
  main_answer: string;
  assumptions: string[];
}

export interface ConfidenceMarker {
  claim_substring: string;
  level: 'HIGH' | 'MEDIUM' | 'UNVERIFIED';
  reason: string;
}

export interface Issue {
  type: 'SOURCE_VERIFICATION_NEEDED' | 'EVIDENCE_OVERREACH' | 'MISSING_CONTEXT';
  title: string;
  explanation: string;
  action_label: string;
}

export interface EvaluationResponse {
  confidence_markers: ConfidenceMarker[];
  issues: Issue[];
}

export interface CombinedBackboneResponse extends GenerationResponse, EvaluationResponse {}
