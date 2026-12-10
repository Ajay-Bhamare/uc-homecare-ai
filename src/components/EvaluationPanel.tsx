import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { SessionEvaluation } from '../types/advisor';

interface EvaluationPanelProps {
  evaluation: SessionEvaluation | null;
  frontendError?: string;
}

export function EvaluationPanel({ evaluation, frontendError }: EvaluationPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!evaluation && !frontendError) return null;

  const effectiveFrontendError = frontendError || evaluation?.frontendError || 'None';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="session-evaluation-content"
        className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold text-slate-800 hover:bg-slate-50 rounded-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
      >
        <span>Session Evaluation &amp; Execution Trace</span>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
          <span className="font-mono tabular-nums">{evaluation?.modelUsed || 'No response'}</span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 text-slate-500" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <div
          id="session-evaluation-content"
          className="border-t border-slate-200 px-5 py-4"
        >
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-slate-500">Detected Intent</dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {evaluation?.detectedIntent || 'Unavailable'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Safety Screening Status</dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {evaluation?.safetyScreeningStatus || 'Unavailable'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Tool Selected</dt>
              <dd className="mt-0.5 font-mono text-xs text-slate-800">
                {evaluation?.toolSelected || 'None'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Tool Invocation Attempted</dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {evaluation ? (evaluation.toolInvocationAttempted ? 'Yes' : 'No') : 'No'}
                <span aria-hidden="true"> · </span>
                <span className="text-slate-700">{evaluation?.toolInvocationStatus || 'Not attempted'}</span>
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Model API Error</dt>
              <dd className="mt-0.5 font-mono text-xs text-slate-800">
                {evaluation?.modelApiError || 'None'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Knowledge Retrieval Error</dt>
              <dd className="mt-0.5 font-mono text-xs text-slate-800">
                {evaluation?.knowledgeRetrievalError || 'None'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Frontend Error</dt>
              <dd className="mt-0.5 font-mono text-xs text-slate-800">
                {effectiveFrontendError}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Fallback Method Used</dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-slate-800">
                {evaluation?.fallbackMethodUsed || 'None'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Matched KB Entries</dt>
              <dd className="mt-0.5 font-mono text-xs text-slate-800">
                {evaluation?.matchedKbEntries && evaluation.matchedKbEntries.length > 0
                  ? evaluation.matchedKbEntries.join(', ')
                  : 'None'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Live Google Search Status</dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-slate-800">
                {evaluation?.googleSearchStatus || 'Disabled by default'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Local Knowledge Base Retrieval Status</dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-slate-800">
                {evaluation?.localKbStatus || 'Not executed'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Manufacturer Source Verification Status</dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-slate-800">
                {evaluation?.manufacturerSourceStatus || 'Unavailable'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Recommendation Category</dt>
              <dd className="mt-0.5 font-medium text-slate-900">
                {evaluation?.recommendationCategory || 'Assessment in progress'}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Troubleshooting Steps Issued</dt>
              <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                {evaluation?.troubleshootingStepsCount ?? 0}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
