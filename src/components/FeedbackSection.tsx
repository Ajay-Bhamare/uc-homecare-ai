import { Check } from 'lucide-react';
import type { SessionFeedback } from '../types/advisor';

interface FeedbackSectionProps {
  feedback: SessionFeedback;
  onChange: (updated: SessionFeedback) => void;
}

export function FeedbackSection({ feedback, onChange }: FeedbackSectionProps) {
  const hasAnySelection =
    Boolean(feedback.problemResolved) ||
    Boolean(feedback.recommendationUseful) ||
    Boolean(feedback.instructionsClear) ||
    Boolean(feedback.stillNeedsProfessional);

  if (feedback.submitted) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span>Thank you for your feedback</span>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          Your feedback selections apply only to this session view and are not transmitted or stored on any server.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-labelledby="feedback-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5"
    >
      <div className="mb-4">
        <h3 id="feedback-heading" className="text-sm font-semibold text-slate-900">
          Optional Session Feedback
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          Help evaluate how well this advisory session worked for your air conditioner, washing machine, or water purifier.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <span className="block text-xs font-medium text-slate-700 mb-1.5">
            Was your problem resolved?
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { value: 'yes', label: 'Yes' },
              { value: 'partially', label: 'Partially' },
              { value: 'no', label: 'No' },
              { value: 'not_applicable', label: 'N/A' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onChange({
                    ...feedback,
                    problemResolved: opt.value as SessionFeedback['problemResolved'],
                  })
                }
                aria-pressed={feedback.problemResolved === opt.value}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  feedback.problemResolved === opt.value
                    ? 'border-violet-600 bg-violet-50 text-violet-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-medium text-slate-700 mb-1.5">
            Was the recommendation useful?
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { value: 'yes', label: 'Yes' },
              { value: 'somewhat', label: 'Somewhat' },
              { value: 'no', label: 'No' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onChange({
                    ...feedback,
                    recommendationUseful: opt.value as SessionFeedback['recommendationUseful'],
                  })
                }
                aria-pressed={feedback.recommendationUseful === opt.value}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  feedback.recommendationUseful === opt.value
                    ? 'border-violet-600 bg-violet-50 text-violet-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-medium text-slate-700 mb-1.5">
            Were the instructions clear?
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { value: 'yes', label: 'Yes' },
              { value: 'somewhat', label: 'Somewhat' },
              { value: 'no', label: 'No' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onChange({
                    ...feedback,
                    instructionsClear: opt.value as SessionFeedback['instructionsClear'],
                  })
                }
                aria-pressed={feedback.instructionsClear === opt.value}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  feedback.instructionsClear === opt.value
                    ? 'border-violet-600 bg-violet-50 text-violet-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-medium text-slate-700 mb-1.5">
            Do you still require professional assistance?
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { value: 'yes', label: 'Yes' },
              { value: 'unsure', label: 'Unsure' },
              { value: 'no', label: 'No' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onChange({
                    ...feedback,
                    stillNeedsProfessional: opt.value as SessionFeedback['stillNeedsProfessional'],
                  })
                }
                aria-pressed={feedback.stillNeedsProfessional === opt.value}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  feedback.stillNeedsProfessional === opt.value
                    ? 'border-violet-600 bg-violet-50 text-violet-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          disabled={!hasAnySelection}
          onClick={() => onChange({ ...feedback, submitted: true })}
          className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
        >
          Submit Feedback
        </button>
      </div>
    </section>
  );
}
