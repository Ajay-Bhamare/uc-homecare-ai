import {
  ShieldAlert,
  Wrench,
  CheckCircle2,
  Eye,
  CalendarClock,
  HelpCircle,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react';
import type { RecommendationCategory, RecommendationOutput } from '../types/advisor';

interface RecommendationCardProps {
  recommendation: RecommendationOutput;
}

function getCategoryStyle(category: RecommendationCategory) {
  switch (category) {
    case 'No service currently indicated':
      return {
        surface: 'border-emerald-200 bg-emerald-50/70',
        headerText: 'text-emerald-900',
        icon: CheckCircle2,
      };
    case 'Safe self-help':
      return {
        surface: 'border-teal-200 bg-teal-50/70',
        headerText: 'text-teal-900',
        icon: CheckCircle2,
      };
    case 'Monitor appliance condition':
      return {
        surface: 'border-sky-200 bg-sky-50/70',
        headerText: 'text-sky-900',
        icon: Eye,
      };
    case 'Plan preventive maintenance':
      return {
        surface: 'border-violet-200 bg-violet-50/70',
        headerText: 'text-violet-950',
        icon: CalendarClock,
      };
    case 'Professional inspection recommended':
      return {
        surface: 'border-amber-300 bg-amber-50/80',
        headerText: 'text-amber-950',
        icon: Wrench,
      };
    case 'Urgent safety concern':
      return {
        surface: 'border-red-300 bg-red-50/90',
        headerText: 'text-red-950',
        icon: ShieldAlert,
      };
    case 'Insufficient information':
    default:
      return {
        surface: 'border-slate-300 bg-slate-50',
        headerText: 'text-slate-900',
        icon: HelpCircle,
      };
  }
}

export function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const style = getCategoryStyle(recommendation.category);
  const Icon = style.icon;

  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 ${style.surface}`}
      aria-labelledby="recommendation-heading"
    >
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 shrink-0 ${style.headerText}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-600">Preliminary Assessment Recommendation</p>
          <h3 id="recommendation-heading" className={`mt-0.5 text-lg font-bold ${style.headerText}`}>
            {recommendation.category}
          </h3>
        </div>
      </div>

      <div className="mt-4 divide-y divide-slate-200/80 rounded-xl border border-slate-200/90 bg-white px-4 py-1 text-sm">
        <div className="py-3.5">
          <h4 className="font-semibold text-slate-900">Assessment Summary</h4>
          <p className="mt-1 leading-relaxed text-slate-700">{recommendation.assessmentSummary}</p>
        </div>

        <div className="py-3.5">
          <h4 className="font-semibold text-slate-900">Reasoning</h4>
          <p className="mt-1 leading-relaxed text-slate-700">{recommendation.reasoning}</p>
        </div>

        {recommendation.possibleCauses.length > 0 && (
          <div className="py-3.5">
            <h4 className="font-semibold text-slate-900">Possible Causes</h4>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
              {recommendation.possibleCauses.map((cause, idx) => (
                <li key={idx} className="leading-relaxed">
                  {cause}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="py-3.5">
          <h4 className="font-semibold text-slate-900">Recommended Next Action</h4>
          <p className="mt-1 leading-relaxed text-slate-800 font-medium">
            {recommendation.recommendedNextAction}
          </p>
        </div>

        {recommendation.safetyPrecautions.length > 0 && (
          <div className="py-3.5">
            <h4 className="flex items-center gap-1.5 font-semibold text-slate-900">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>Important Safety Precautions</span>
            </h4>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
              {recommendation.safetyPrecautions.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="py-3.5">
          <h4 className="font-semibold text-slate-900">Manufacturer &amp; Reference Sources</h4>
          {recommendation.sourceLinks.length > 0 ? (
            <ul className="mt-1.5 space-y-2">
              {recommendation.sourceLinks.map((src) => (
                <li key={`${src.id || 'src'}-${src.url}`} className="text-xs leading-relaxed">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-500">
                    {src.id && (
                      <span className="font-mono font-semibold text-slate-800">{src.id}</span>
                    )}
                    {src.scope && (
                      <>
                        {src.id && <span aria-hidden="true">·</span>}
                        <span>{src.scope}</span>
                      </>
                    )}
                    {src.verificationDate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Verified {src.verificationDate}</span>
                      </>
                    )}
                  </div>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-violet-700 hover:text-violet-900 hover:underline break-all"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-slate-600">
              No verified manufacturer source links were retrieved for this session. Guidance is based on general non-invasive appliance safety practices.
            </p>
          )}
        </div>

        <div className="py-3.5">
          <h4 className="font-semibold text-slate-900">Remaining Uncertainty</h4>
          <p className="mt-1 leading-relaxed text-slate-600">{recommendation.remainingUncertainty}</p>
        </div>
      </div>
    </div>
  );
}
