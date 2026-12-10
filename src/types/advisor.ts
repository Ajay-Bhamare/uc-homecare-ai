export type ApplianceType = 'air_conditioner' | 'washing_machine' | 'water_purifier';

export type ConditionStatus = 'normal_maintenance' | 'experiencing_issue';

export type DetectedIntent =
  | 'Maintenance assessment'
  | 'Troubleshooting'
  | 'Safety emergency'
  | 'Clarification'
  | 'Out-of-scope request';

export type RecommendationCategory =
  | 'No service currently indicated'
  | 'Safe self-help'
  | 'Monitor appliance condition'
  | 'Plan preventive maintenance'
  | 'Professional inspection recommended'
  | 'Urgent safety concern'
  | 'Insufficient information';

export interface ApplianceContext {
  applianceType: ApplianceType;
  brandModel: string;
  purificationTechnology: string;
  age: string;
  lastServiceDate: string;
  lastServiceUnknown: boolean;
  lastFilterReplacementDate: string;
  lastFilterReplacementUnknown: boolean;
  usageFrequency: string;
  condition: ConditionStatus;
  symptoms: string;
}

export interface SourceLink {
  id?: string;
  title: string;
  url: string;
  scope?: string;
  verificationDate?: string;
}

export interface RecommendationOutput {
  category: RecommendationCategory;
  assessmentSummary: string;
  reasoning: string;
  possibleCauses: string[];
  recommendedNextAction: string;
  safetyPrecautions: string[];
  sourceLinks: SourceLink[];
  remainingUncertainty: string;
}

export interface SessionEvaluation {
  detectedIntent: DetectedIntent;
  safetyScreeningStatus: string;
  safetyLocked: boolean;
  toolSelected: string;
  toolInvocationAttempted: boolean;
  toolInvocationStatus: 'Succeeded' | 'Failed' | 'Not attempted';
  matchedKbEntries: string[];
  googleSearchStatus: string;
  modelApiError: string;
  knowledgeRetrievalError: string;
  frontendError: string;
  errorCategory: string;
  localKbStatus: string;
  manufacturerSourceStatus: string;
  fallbackMethodUsed: string;
  toolsInvoked: string[];
  manufacturerGuidanceRetrieved: boolean;
  recommendationCategory: RecommendationCategory | 'Assessment in progress';
  troubleshootingStepsCount: number;
  modelUsed: string;
  groundingStatus: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  followUpQuestion?: string;
  quickReplies?: string[];
  sources?: SourceLink[];
  recommendation?: RecommendationOutput | null;
  safetyAlert?: boolean;
  timestamp: string;
}

export interface AdvisorApiResponse {
  reply: string;
  followUpQuestion?: string;
  quickReplies?: string[];
  isTroubleshootingStep: boolean;
  safetyAlert: boolean;
  safetyLocked: boolean;
  updatedContext: ApplianceContext;
  recommendation: RecommendationOutput | null;
  evaluation: SessionEvaluation;
  sources: SourceLink[];
}

export interface SessionFeedback {
  problemResolved: 'yes' | 'partially' | 'no' | 'not_applicable' | '';
  recommendationUseful: 'yes' | 'somewhat' | 'no' | '';
  instructionsClear: 'yes' | 'somewhat' | 'no' | '';
  stillNeedsProfessional: 'yes' | 'unsure' | 'no' | '';
  submitted: boolean;
}
