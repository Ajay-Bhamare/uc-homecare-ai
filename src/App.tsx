import { useState } from 'react';
import { ShieldCheck, SearchCheck, Ban } from 'lucide-react';
import { Header } from './components/Header';
import { ApplianceForm } from './components/ApplianceForm';
import { AdvisorWorkspace } from './components/AdvisorWorkspace';
import { EvaluationPanel } from './components/EvaluationPanel';
import { FeedbackSection } from './components/FeedbackSection';
import type {
  AdvisorApiResponse,
  ApplianceContext,
  ChatMessage,
  RecommendationOutput,
  SessionEvaluation,
  SessionFeedback,
} from './types/advisor';

const INITIAL_CONTEXT: ApplianceContext = {
  applianceType: 'air_conditioner',
  brandModel: '',
  purificationTechnology: 'Unknown',
  age: 'Unknown',
  lastServiceDate: '',
  lastServiceUnknown: true,
  lastFilterReplacementDate: '',
  lastFilterReplacementUnknown: true,
  usageFrequency: 'Unknown',
  condition: 'experiencing_issue',
  symptoms: '',
};

const INITIAL_FEEDBACK: SessionFeedback = {
  problemResolved: '',
  recommendationUseful: '',
  instructionsClear: '',
  stillNeedsProfessional: '',
  submitted: false,
};

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [context, setContext] = useState<ApplianceContext>(INITIAL_CONTEXT);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [recommendation, setRecommendation] = useState<RecommendationOutput | null>(null);
  const [evaluation, setEvaluation] = useState<SessionEvaluation | null>(null);
  const [feedback, setFeedback] = useState<SessionFeedback>(INITIAL_FEEDBACK);
  const [safetyLocked, setSafetyLocked] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [apiError, setApiError] = useState('');
  const [frontendError, setFrontendError] = useState('');
  const [lastPendingTurn, setLastPendingTurn] = useState<{
    history: Array<{ role: 'user' | 'assistant'; content: string }>;
    userMessage: string;
    priorSteps: number;
    contextSnapshot: ApplianceContext;
    safetyLockedSnapshot: boolean;
  } | null>(null);

  const callAdvisorApi = async (
    historyToSend: Array<{ role: 'user' | 'assistant'; content: string }>,
    userMessage: string,
    priorSteps: number,
    contextSnapshot: ApplianceContext,
    safetyLockedSnapshot: boolean
  ) => {
    setIsLoading(true);
    setApiError('');
    setFrontendError('');
    setLastPendingTurn({
      history: historyToSend,
      userMessage,
      priorSteps,
      contextSnapshot,
      safetyLockedSnapshot,
    });

    try {
      const response = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applianceContext: contextSnapshot,
          history: historyToSend,
          userMessage,
          priorTroubleshootingSteps: priorSteps,
          safetyLocked: safetyLockedSnapshot,
        }),
      });

      const data = (await response.json()) as AdvisorApiResponse & {
        error?: string;
        code?: string;
      };

      if (!response.ok) {
        const errMsg =
          data?.error || `Request failed with status ${response.status}. Please try again.`;
        setApiError(errMsg);
        if (response.status >= 400 && response.status < 500 && data?.code !== 'QUOTA_EXHAUSTED') {
          setFrontendError(`HTTP_${response.status} (${data?.code || 'CLIENT_REQUEST_ERROR'})`);
        }
        return;
      }

      if (data.updatedContext) {
        setContext(data.updatedContext);
      }

      if (data.safetyLocked) {
        setSafetyLocked(true);
      }

      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        followUpQuestion: data.followUpQuestion || undefined,
        quickReplies: data.quickReplies || [],
        sources: data.sources || [],
        recommendation: data.recommendation,
        safetyAlert: data.safetyAlert,
        timestamp: formatTime(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      if (data.recommendation) {
        setRecommendation(data.recommendation);
      }
      setEvaluation(data.evaluation);
      setLastPendingTurn(null);
    } catch {
      setFrontendError('NETWORK_ERROR (Failed to reach /api/advisor)');
      setApiError(
        'Network connection failed while contacting the server. Please check your connection and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartAssistance = async () => {
    setValidationError('');
    if (context.condition === 'experiencing_issue' && !context.symptoms.trim()) {
      setValidationError('Please describe the symptoms you are seeing before starting.');
      return;
    }

    const initialSummary =
      context.symptoms.trim() ||
      (context.condition === 'normal_maintenance'
        ? 'Checking whether routine preventive maintenance is needed right now.'
        : 'Requesting troubleshooting guidance.');

    const initialUserMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: initialSummary,
      timestamp: formatTime(),
    };

    setMessages([initialUserMsg]);
    setRecommendation(null);
    setEvaluation(null);
    setFeedback(INITIAL_FEEDBACK);
    setSafetyLocked(false);

    await callAdvisorApi([], '', 0, context, false);
  };

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: formatTime(),
    };

    const historyForApi = messages.map((m) => ({
      role: m.role,
      content: m.followUpQuestion ? `${m.content}\n\nQuestion asked: ${m.followUpQuestion}` : m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    const currentSteps = evaluation?.troubleshootingStepsCount ?? 0;

    await callAdvisorApi(historyForApi, text, currentSteps, context, safetyLocked);
  };

  const handleRetry = () => {
    if (!lastPendingTurn || isLoading) return;
    void callAdvisorApi(
      lastPendingTurn.history,
      lastPendingTurn.userMessage,
      lastPendingTurn.priorSteps,
      lastPendingTurn.contextSnapshot,
      lastPendingTurn.safetyLockedSnapshot
    );
  };

  const handleReset = () => {
    setContext(INITIAL_CONTEXT);
    setMessages([]);
    setRecommendation(null);
    setEvaluation(null);
    setFeedback(INITIAL_FEEDBACK);
    setSafetyLocked(false);
    setValidationError('');
    setApiError('');
    setFrontendError('');
    setLastPendingTurn(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Header hasActiveSession={messages.length > 0} onReset={handleReset} />

      <main className="flex-1">
        {/* Hero Intro Section */}
        <section id="advisor" className="border-b border-slate-100 bg-slate-50/40">
          <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
            <p className="text-xs font-semibold text-violet-700">
              Understand. Troubleshoot. Maintain.
            </p>
            <h1 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Home Maintenance &amp; Troubleshooting Advisor
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Get safe, step-by-step preliminary checks for air conditioners, washing machines, and water purifiers (RO, UV, UF)—and honest guidance on whether professional service or filter care is genuinely needed.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Air Conditioners, Washing Machines &amp; Water Purifiers
              <span aria-hidden="true"> · </span>
              No Sign-Up Required
              <span aria-hidden="true"> · </span>
              Independent Educational Prototype
            </p>
          </div>
        </section>

        {/* Main 2-Column Workspace */}
        <section className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ApplianceForm
                context={context}
                onChange={setContext}
                onSubmit={() => void handleStartAssistance()}
                isLoading={isLoading}
                hasStarted={messages.length > 0}
                validationError={validationError}
              />
            </div>

            <div className="space-y-5 lg:col-span-7">
              <AdvisorWorkspace
                applianceContext={context}
                messages={messages}
                recommendation={recommendation}
                safetyLocked={safetyLocked}
                isLoading={isLoading}
                errorMessage={apiError}
                onSendMessage={(msg) => void handleSendMessage(msg)}
                onRetry={handleRetry}
                onReset={handleReset}
              />

              <EvaluationPanel evaluation={evaluation} frontendError={frontendError} />

              {recommendation && (
                <FeedbackSection feedback={feedback} onChange={setFeedback} />
              )}
            </div>
          </div>
        </section>

        {/* Supporting Context Sections */}
        <section
          id="how-it-works"
          className="border-t border-slate-200 bg-slate-50/50"
        >
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <SearchCheck className="h-4 w-4 text-violet-700 shrink-0" aria-hidden="true" />
                  <h2>Grounded Guidance</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  The advisor checks a local manufacturer knowledge base first and attempts web search grounding when supported by the free quota. If verified official guidance is unavailable, it says so openly without inventing schedules.
                </p>
              </div>

              <div id="safety-scope">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Ban className="h-4 w-4 text-violet-700 shrink-0" aria-hidden="true" />
                  <h2>Strict Safety Boundaries</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Troubleshooting stops immediately if smoke, burning smells, sparks, shocks, or water near electrical parts are reported. The advisor never suggests opening panels, handling wiring, touching refrigerant, bypassing water filters or safety cutoffs, modifying internal plumbing, or certifying drinking water as safe from taste, appearance, or TDS alone.
                </p>
              </div>

              <div id="privacy">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-violet-700 shrink-0" aria-hidden="true" />
                  <h2>Neutral &amp; Unbiased</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Routine servicing or filter replacement is never recommended just because a calendar interval passed. When professional inspection is warranted, Urban Company or authorized brand service centers are noted neutrally without auto-booking.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <strong>Privacy Notice:</strong> Your appliance details (across air conditioners, washing machines, and water purifiers) and messages are transmitted to our server and processed by the AI provider to generate responses. Conversations are not saved to a database, and personal names, addresses, phone numbers, or invoices are not collected.
          </p>
          <p className="shrink-0">
            Independent educational prototype inspired by Urban Company — not an official Urban Company app.
          </p>
        </div>
      </footer>
    </div>
  );
}
