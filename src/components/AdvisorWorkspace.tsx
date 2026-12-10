import { useState, useRef, useEffect } from 'react';
import { Send, ShieldAlert, AlertTriangle, RotateCcw, Loader2, ExternalLink } from 'lucide-react';
import type { ApplianceContext, ChatMessage, RecommendationOutput } from '../types/advisor';
import { RecommendationCard } from './RecommendationCard';

interface AdvisorWorkspaceProps {
  applianceContext: ApplianceContext;
  messages: ChatMessage[];
  recommendation: RecommendationOutput | null;
  safetyLocked: boolean;
  isLoading: boolean;
  errorMessage: string;
  onSendMessage: (message: string) => void;
  onRetry: () => void;
  onReset: () => void;
}

export function AdvisorWorkspace({
  applianceContext,
  messages,
  recommendation,
  safetyLocked,
  isLoading,
  errorMessage,
  onSendMessage,
  onRetry,
  onReset,
}: AdvisorWorkspaceProps) {
  const [draft, setDraft] = useState('');
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messages.length > 0 || isLoading) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages.length, isLoading]);

  const hasStarted = messages.length > 0;
  const latestAssistant = [...messages].reverse().find((m) => m.role === 'assistant');
  const isUrgentSafetyStop = safetyLocked || recommendation?.category === 'Urgent safety concern';

  const applianceLabel =
    applianceContext.applianceType === 'air_conditioner'
      ? 'Air Conditioner'
      : applianceContext.applianceType === 'washing_machine'
        ? 'Washing Machine'
        : 'Water Purifier';
  const lastServiceLabel = applianceContext.lastServiceUnknown
    ? 'Last service: Unknown'
    : applianceContext.lastServiceDate
      ? `Last service: ${applianceContext.lastServiceDate}`
      : 'Last service: Not specified';
  const lastFilterLabel = applianceContext.lastFilterReplacementUnknown
    ? 'Last filter: Unknown'
    : applianceContext.lastFilterReplacementDate
      ? `Last filter: ${applianceContext.lastFilterReplacementDate}`
      : 'Last filter: Not specified';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean || isLoading) return;
    setDraft('');
    onSendMessage(clean);
  };

  return (
    <div className="space-y-5">
      <section
        aria-labelledby="advisor-panel-heading"
        className="rounded-2xl border border-slate-200 bg-white flex flex-col"
      >
        {/* Top Context Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2 id="advisor-panel-heading" className="text-base font-semibold text-slate-900">
              AI Maintenance &amp; Troubleshooting Advisor
            </h2>
            {hasStarted ? (
              <p className="mt-0.5 text-xs text-slate-500 truncate">
                <span>{applianceLabel}</span>
                {applianceContext.applianceType === 'water_purifier' &&
                applianceContext.purificationTechnology &&
                applianceContext.purificationTechnology !== 'Unknown' ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>{applianceContext.purificationTechnology}</span>
                  </>
                ) : null}
                {applianceContext.brandModel ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>{applianceContext.brandModel}</span>
                  </>
                ) : null}
                <span aria-hidden="true"> · </span>
                <span>{applianceContext.age}</span>
                <span aria-hidden="true"> · </span>
                <span>{lastServiceLabel}</span>
                {applianceContext.applianceType === 'water_purifier' ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>{lastFilterLabel}</span>
                  </>
                ) : null}
              </p>
            ) : (
              <p className="mt-0.5 text-xs text-slate-500">
                Safety-first guidance · One check at a time · No unnecessary servicing
              </p>
            )}
          </div>

          {hasStarted && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Start Over</span>
            </button>
          )}
        </div>

        {/* Empty State vs Active Thread */}
        {!hasStarted && !isLoading && !errorMessage ? (
          <div className="px-5 py-8 sm:px-6 sm:py-10">
            <h3 className="text-base font-semibold text-slate-900">
              Ready when you are
            </h3>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-600">
              Complete the appliance details on the left and click <strong>Get AI Assistance</strong>. The advisor adapts to whether your appliance is running normally or experiencing a fault.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-violet-800">01. Safety Screening</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Checks for burning smells, sparks, leaks near power, or electrical risks before any troubleshooting.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-violet-800">02. One Safe Check</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Walks through simple, non-invasive observations one question at a time without technical jargon.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-violet-800">03. Honest Guidance</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Recommends self-help, monitoring, preventive care, or qualified inspection only when justified.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 space-y-4 px-5 py-5 sm:px-6 max-h-[520px] overflow-y-auto">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-violet-700 text-white'
                        : msg.safetyAlert
                          ? 'border border-red-300 bg-red-50 text-red-950'
                          : 'border border-slate-200 bg-slate-50/70 text-slate-800'
                    }`}
                  >
                    {msg.safetyAlert && !isUser && (
                      <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-red-800">
                        <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Urgent Safety Alert — Stop Troubleshooting</span>
                      </div>
                    )}

                    <div className="whitespace-pre-line">{msg.content}</div>

                    {!isUser && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 border-t border-slate-200/80 pt-2.5 text-xs text-slate-600">
                        <p className="font-semibold text-slate-800">Retrieved Manufacturer Sources:</p>
                        <ul className="mt-1 space-y-1">
                          {msg.sources.map((src) => (
                            <li key={`${src.id || 'src'}-${src.url}`}>
                              {src.id && (
                                <span className="font-mono font-semibold text-slate-800 mr-1.5">
                                  [{src.id}]
                                </span>
                              )}
                              <a
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-violet-700 hover:text-violet-900 hover:underline break-all"
                              >
                                <span>{src.title}</span>
                                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                              </a>
                              {src.scope && (
                                <span className="text-slate-500"> · {src.scope}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {!isUser && msg.followUpQuestion && (
                      <div className="mt-3 border-t border-slate-200/80 pt-2.5 font-medium text-slate-900">
                        {msg.followUpQuestion}
                      </div>
                    )}
                  </div>

                  <span className="mt-1 px-1 text-[11px] text-slate-400 tabular-nums">
                    {isUser ? 'You' : 'UC HomeCare AI'} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  <Loader2 className="h-4 w-4 animate-spin text-violet-700 shrink-0" aria-hidden="true" />
                  <span>Reviewing appliance context and checking guidance...</span>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="font-semibold">Unable to get AI response</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-red-800">{errorMessage}</p>
                    <button
                      type="button"
                      onClick={onRetry}
                      disabled={isLoading}
                      className="mt-2.5 inline-flex items-center rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-900 hover:bg-red-100 transition-colors whitespace-nowrap shrink-0"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>
        )}

        {/* Quick Reply Suggestions + Chat Input */}
        {hasStarted && (
          <div className="border-t border-slate-200 bg-slate-50/50 px-5 py-4 sm:px-6 rounded-b-2xl">
            {!isLoading &&
              !isUrgentSafetyStop &&
              latestAssistant?.quickReplies &&
              latestAssistant.quickReplies.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {latestAssistant.quickReplies.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => onSendMessage(option)}
                      className="rounded-xl border border-violet-200 bg-white px-3 py-1.5 text-xs font-medium text-violet-900 hover:border-violet-400 hover:bg-violet-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}

            <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
              <label htmlFor="chat-reply-input" className="sr-only">
                Reply to UC HomeCare AI
              </label>
              <input
                id="chat-reply-input"
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                disabled={isLoading}
                maxLength={1500}
                placeholder={
                  isUrgentSafetyStop
                    ? 'Ask a safety follow-up question or click Reset Conversation...'
                    : 'Answer the question or share what you observed...'
                }
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-100"
              />
              <button
                type="submit"
                disabled={isLoading || !draft.trim()}
                aria-label="Send message"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800 transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        )}
      </section>

      {/* Structured Recommendation Output */}
      {recommendation && <RecommendationCard recommendation={recommendation} />}
    </div>
  );
}
