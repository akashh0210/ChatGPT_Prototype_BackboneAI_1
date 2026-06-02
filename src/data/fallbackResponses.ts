import type { CombinedBackboneResponse } from '../types/backbone';

export const fallbackResponses: Record<string, CombinedBackboneResponse> = {
  'remote-work': {
    reasoning_steps: [
      "Looked for recent peer-reviewed studies on remote work outcomes",
      "Cross-referenced with industry surveys and meta-analyses",
      "Considered variation by role, seniority, and team structure"
    ],
    main_answer: "Research on remote work productivity since 2020 paints a nuanced picture. A widely cited Stanford study reported measurable productivity differences between remote and in-office workers. Worker self-reported focus tends to be higher at home, particularly for deep, individual tasks. The most consistent finding across meta-analyses is that remote work effects vary substantially by role, task type, and team structure.",
    assumptions: [
      "Assumes post-2020 data",
      "Assumes general knowledge workers, not specific roles"
    ],
    confidence_markers: [
      { claim_substring: "widely cited Stanford study", level: "UNVERIFIED", reason: "Couldn't confirm specific study in training data" },
      { claim_substring: "Worker self-reported focus", level: "MEDIUM", reason: "Self-report data; methodology varies" },
      { claim_substring: "effects vary substantially by role", level: "HIGH", reason: "Consistently supported across meta-analyses" }
    ],
    issues: [
      { type: "SOURCE_VERIFICATION_NEEDED", title: "Specific study citations should be verified against original sources", explanation: "The cited Stanford study on remote work productivity could not be confirmed in training data.", action_label: "Search for source" },
      { type: "EVIDENCE_OVERREACH", title: "Conclusion is stronger than the evidence supports", explanation: "The summary moved from 'remote workers performed comparably' to broader conclusions not supported by the cited evidence.", action_label: "Show the original evidence" },
      { type: "MISSING_CONTEXT", title: "Effects vary significantly by role", explanation: "Remote work outcomes differ significantly by job type, seniority, and team structure. This summary generalizes.", action_label: "What context is missing?" }
    ]
  },
  'rag-finetuning': {
    reasoning_steps: [
      "Identified core technical distinctions: dynamic retrieval vs static weight adjustments",
      "Weighed startup constraints: speed-to-market, budget, engineering resources",
      "Synthesized hybrid deployment options for specialized domains"
    ],
    main_answer: "For most startups, Retrieval-Augmented Generation (RAG) is the optimal starting point. RAG is cheaper to implement, connects directly to external data sources, and allows real-time updates. Fine-tuning should be reserved for adapting tone, learning specific formats, or training highly specialized reasoning capabilities. A common hybrid approach is to start with RAG to build the prototype, then fine-tune a model using queries captured from production.",
    assumptions: [
      "Assumes startup has limited initial GPU budget",
      "Assumes data privacy is not a total blocker for using APIs"
    ],
    confidence_markers: [
      { claim_substring: "optimal starting point", level: "HIGH", reason: "Broad industry consensus due to lower cost and faster iterations" },
      { claim_substring: "connects directly to external data", level: "HIGH", reason: "Inherent architectural characteristic of RAG pipelines" },
      { claim_substring: "reserved for adapting tone", level: "MEDIUM", reason: "Fine-tuning also impacts core logic, though tone is a primary use case" }
    ],
    issues: [
      { type: "MISSING_CONTEXT", title: "Ignores custom latency requirements", explanation: "RAG adds an extra database lookup step which increases response latency. This is neglected in the startup recommendation.", action_label: "What context is missing?" },
      { type: "EVIDENCE_OVERREACH", title: "Fine-tuning claims are overly simplified", explanation: "Suggesting fine-tuning is only for tone understates its utility in alignment, strict constraint parsing, and function calling.", action_label: "Show the original evidence" },
      { type: "SOURCE_VERIFICATION_NEEDED", title: "Startup implementation cost estimates need local validation", explanation: "The recommendation assumes standard cloud API pricing, which might differ if custom self-hosted vector databases are required.", action_label: "Search for source" }
    ]
  },
  'job-offers': {
    reasoning_steps: [
      "Analyzed the trade-off between higher immediate salary and brand equity stability",
      "Evaluated long-term career growth trajectory by company type",
      "Structured decision framework separating financial risk from professional progression"
    ],
    main_answer: "Taking Job B at the top-tier firm is generally the safer long-term career play. The brand equity of a prestigious firm creates a career multiplier that offsets the lower initial salary. However, if you have immediate financial obligations, Job A's 30% premium provides critical liquidity. Most senior professionals who chose early-stage startup roles reported accelerated learning but high stress. You should list your primary goal for the next 24 months before deciding.",
    assumptions: [
      "Assumes the user is in an early-to-mid career stage",
      "Assumes the top-tier firm has structured career progression tracks"
    ],
    confidence_markers: [
      { claim_substring: "safer long-term career play", level: "MEDIUM", reason: "Brand equity is valuable, but dynamic market shifts can alter firm prestige" },
      { claim_substring: "career multiplier", level: "MEDIUM", reason: "Plentiful anecdotal evidence, but hard to measure quantitatively" },
      { claim_substring: "Most senior professionals who chose", level: "UNVERIFIED", reason: "Broad generalization based on survey data of unspecified size" }
    ],
    issues: [
      { type: "SOURCE_VERIFICATION_NEEDED", title: "Specific claim about senior professional career paths cannot be verified", explanation: "The claim that most senior professionals reported accelerated learning relies on survey data not verified in context.", action_label: "Search for source" },
      { type: "MISSING_CONTEXT", title: "Ignores individual risk tolerance and equity component", explanation: "The analysis assumes cash-only compensation and fails to evaluate stock options or local cost of living.", action_label: "What context is missing?" },
      { type: "EVIDENCE_OVERREACH", title: "Brand equity is positioned as a guaranteed career multiplier", explanation: "The response assumes brand prestige translates to individual career advancement without considering team performance.", action_label: "Show the original evidence" }
    ]
  },
  'product-strategy': {
    reasoning_steps: [
      "Deconstructed the product strategy statement into core pillars: accuracy and latency",
      "Compared against typical healthcare AI entry barriers and regulatory constraints",
      "Analyzed potential failure modes of competing on speed vs validation"
    ],
    main_answer: "The strategy of competing on speed and accuracy is a classic commodity trap. In healthcare AI, superior accuracy is table stakes, not a differentiator, and faster responses are rarely the deciding factor for clinical adoption. The real bottleneck is clinical validation, workflow integration, and HIPAA compliance. A stronger strategy would focus on seamless EHR integrations or clinical safety benchmarks where competitors face regulatory hurdles.",
    assumptions: [
      "Assumes the target audience is clinical environments, not consumers",
      "Assumes competitors already have standard generative capabilities"
    ],
    confidence_markers: [
      { claim_substring: "commodity trap", level: "MEDIUM", reason: "Competency on speed/accuracy can be a short-term winner but fades fast" },
      { claim_substring: "real bottleneck is clinical validation", level: "HIGH", reason: "Consistently documented across healthcare software case studies" },
      { claim_substring: "EHR integrations", level: "HIGH", reason: "Major EHR vendors hold dominant market shares; integration is critical" }
    ],
    issues: [
      { type: "EVIDENCE_OVERREACH", title: "Competing on speed is dismissed too quickly", explanation: "For specific clinical tasks like real-time scribing, speed/latency is a major differentiator.", action_label: "Show the original evidence" },
      { type: "MISSING_CONTEXT", title: "Omit regulatory and compliance cost hurdles", explanation: "Creating compliance workflows is highly expensive. The strategy critique ignores funding requirements.", action_label: "What context is missing?" },
      { type: "SOURCE_VERIFICATION_NEEDED", title: "Verification of EHR integration feasibility is required", explanation: "Integration claims rely on open API standards (like FHIR) which vary by hospital deployment.", action_label: "Search for source" }
    ]
  }
};
