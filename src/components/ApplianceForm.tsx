import { Wind, Disc, Droplets, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import type { ApplianceContext, ApplianceType, ConditionStatus } from '../types/advisor';

interface ApplianceFormProps {
  context: ApplianceContext;
  onChange: (updated: ApplianceContext) => void;
  onSubmit: () => void;
  isLoading: boolean;
  hasStarted: boolean;
  validationError: string;
}

const AGE_OPTIONS = [
  'Unknown',
  'Less than 1 year',
  '1–3 years',
  '3–5 years',
  '5–8 years',
  '8+ years',
];

const USAGE_OPTIONS = [
  'Unknown',
  'Light (a few times a month)',
  'Moderate (several times a week)',
  'Daily (household drinking water)',
  'Heavy (daily / multiple hours or cycles)',
  'Seasonal heavy use',
];

const PURIFICATION_TECH_OPTIONS = [
  'Unknown',
  'RO (Reverse Osmosis)',
  'UV (Ultraviolet)',
  'UF (Ultrafiltration)',
  'RO + UV',
  'RO + UV + UF',
  'Gravity / Non-electric UF',
];

interface SamplePreset {
  label: string;
  data: Partial<ApplianceContext>;
}

const SAMPLE_PRESETS: SamplePreset[] = [
  {
    label: 'AC not turning on',
    data: {
      applianceType: 'air_conditioner',
      brandModel: 'LG Dual Inverter Split AC',
      purificationTechnology: 'Unknown',
      age: '3–5 years',
      lastServiceUnknown: true,
      lastServiceDate: '',
      lastFilterReplacementUnknown: true,
      lastFilterReplacementDate: '',
      usageFrequency: 'Heavy (daily / multiple hours or cycles)',
      condition: 'experiencing_issue',
      symptoms: 'My AC is not turning on at all when I press the remote power button.',
    },
  },
  {
    label: 'AC maintenance check',
    data: {
      applianceType: 'air_conditioner',
      brandModel: 'Daikin 1.5 Ton Inverter',
      purificationTechnology: 'Unknown',
      age: '1–3 years',
      lastServiceUnknown: false,
      lastServiceDate: '2026-04',
      lastFilterReplacementUnknown: true,
      lastFilterReplacementDate: '',
      usageFrequency: 'Moderate (several times a week)',
      condition: 'normal_maintenance',
      symptoms: 'Cooling feels normal and airflow is good. Wondering if I need a paid service right now or just filter cleaning.',
    },
  },
  {
    label: 'Washer not draining',
    data: {
      applianceType: 'washing_machine',
      brandModel: 'Bosch Serie 6 Front Load',
      purificationTechnology: 'Unknown',
      age: '5–8 years',
      lastServiceUnknown: true,
      lastServiceDate: '',
      lastFilterReplacementUnknown: true,
      lastFilterReplacementDate: '',
      usageFrequency: 'Heavy (daily / multiple hours or cycles)',
      condition: 'experiencing_issue',
      symptoms: 'The wash cycle finishes, but water stays inside the drum and it will not spin dry.',
    },
  },
  {
    label: 'Purifier low water flow',
    data: {
      applianceType: 'water_purifier',
      brandModel: 'Kent Grand Plus',
      purificationTechnology: 'RO + UV + UF',
      age: '1–3 years',
      lastServiceUnknown: true,
      lastServiceDate: '',
      lastFilterReplacementUnknown: true,
      lastFilterReplacementDate: '',
      usageFrequency: 'Daily (household drinking water)',
      condition: 'experiencing_issue',
      symptoms: 'Water flow from the purifier tap is very slow and the storage tank is not filling completely.',
    },
  },
  {
    label: 'Purifier unusual taste',
    data: {
      applianceType: 'water_purifier',
      brandModel: 'Livpure Glo',
      purificationTechnology: 'RO + UV',
      age: '1–3 years',
      lastServiceUnknown: false,
      lastServiceDate: '2026-06',
      lastFilterReplacementUnknown: false,
      lastFilterReplacementDate: '2026-06',
      usageFrequency: 'Daily (household drinking water)',
      condition: 'experiencing_issue',
      symptoms: 'The purified water suddenly has an unusual chemical taste and slight odor.',
    },
  },
];

export function ApplianceForm({
  context,
  onChange,
  onSubmit,
  isLoading,
  hasStarted,
  validationError,
}: ApplianceFormProps) {
  const updateField = <K extends keyof ApplianceContext>(key: K, value: ApplianceContext[K]) => {
    onChange({ ...context, [key]: value });
  };

  const handleApplianceSelect = (applianceType: ApplianceType) => {
    onChange({ ...context, applianceType });
  };

  const handleConditionSelect = (condition: ConditionStatus) => {
    onChange({ ...context, condition });
  };

  const applyPreset = (preset: SamplePreset) => {
    onChange({
      ...context,
      ...preset.data,
    });
  };

  return (
    <section
      aria-labelledby="appliance-details-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 id="appliance-details-heading" className="text-lg font-semibold text-slate-900">
            Appliance Details
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Share what you know. Unknown fields are completely fine.
          </p>
        </div>
      </div>

      {!hasStarted && (
        <div className="mb-5">
          <p className="mb-2 text-xs font-medium text-slate-500">Quick examples to try:</p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="space-y-5"
      >
        {/* Appliance Selection */}
        <div>
          <span className="block text-sm font-medium text-slate-800 mb-2">
            Appliance Type
          </span>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3" role="group" aria-label="Appliance Type">
            <button
              type="button"
              onClick={() => handleApplianceSelect('air_conditioner')}
              aria-pressed={context.applianceType === 'air_conditioner'}
              disabled={hasStarted}
              className={`flex items-center justify-center gap-2 sm:flex-col sm:gap-1.5 rounded-xl border px-3 py-2.5 text-center text-xs sm:text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 disabled:opacity-70 disabled:cursor-not-allowed ${
                context.applianceType === 'air_conditioner'
                  ? 'border-violet-600 bg-violet-50 text-violet-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Wind className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
              <span>Air Conditioner</span>
            </button>

            <button
              type="button"
              onClick={() => handleApplianceSelect('washing_machine')}
              aria-pressed={context.applianceType === 'washing_machine'}
              disabled={hasStarted}
              className={`flex items-center justify-center gap-2 sm:flex-col sm:gap-1.5 rounded-xl border px-3 py-2.5 text-center text-xs sm:text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 disabled:opacity-70 disabled:cursor-not-allowed ${
                context.applianceType === 'washing_machine'
                  ? 'border-violet-600 bg-violet-50 text-violet-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Disc className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
              <span>Washing Machine</span>
            </button>

            <button
              type="button"
              onClick={() => handleApplianceSelect('water_purifier')}
              aria-pressed={context.applianceType === 'water_purifier'}
              disabled={hasStarted}
              className={`flex items-center justify-center gap-2 sm:flex-col sm:gap-1.5 rounded-xl border px-3 py-2.5 text-center text-xs sm:text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 disabled:opacity-70 disabled:cursor-not-allowed ${
                context.applianceType === 'water_purifier'
                  ? 'border-violet-600 bg-violet-50 text-violet-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Droplets className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
              <span>Water Purifier</span>
            </button>
          </div>
        </div>

        {/* Brand & Model */}
        <div>
          <label htmlFor="brandModel" className="block text-sm font-medium text-slate-800 mb-1.5">
            Brand &amp; Model Number <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="brandModel"
            type="text"
            value={context.brandModel}
            onChange={(e) => updateField('brandModel', e.target.value)}
            disabled={hasStarted}
            maxLength={120}
            placeholder={
              context.applianceType === 'air_conditioner'
                ? 'e.g., LG Dual Inverter, Daikin FTKF50'
                : context.applianceType === 'washing_machine'
                  ? 'e.g., Bosch Serie 6, Samsung WW80T504DAN/IM'
                  : 'e.g., Kent Grand Plus, Aquaguard Aura, Pureit, Livpure Glo'
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-50 disabled:text-slate-600"
          />
        </div>

        {/* Purification Technology (Water Purifier only) */}
        {context.applianceType === 'water_purifier' && (
          <div>
            <label htmlFor="purificationTechnology" className="block text-sm font-medium text-slate-800 mb-1.5">
              Purification Technology <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <select
              id="purificationTechnology"
              value={context.purificationTechnology}
              onChange={(e) => updateField('purificationTechnology', e.target.value)}
              disabled={hasStarted}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-50 disabled:text-slate-600"
            >
              {PURIFICATION_TECH_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Age & Usage Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="applianceAge" className="block text-sm font-medium text-slate-800 mb-1.5">
              Appliance Age
            </label>
            <select
              id="applianceAge"
              value={context.age}
              onChange={(e) => updateField('age', e.target.value)}
              disabled={hasStarted}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-50 disabled:text-slate-600"
            >
              {AGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="usageFrequency" className="block text-sm font-medium text-slate-800 mb-1.5">
              Usage Frequency
            </label>
            <select
              id="usageFrequency"
              value={context.usageFrequency}
              onChange={(e) => updateField('usageFrequency', e.target.value)}
              disabled={hasStarted}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-50 disabled:text-slate-600"
            >
              {USAGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Last Service Date */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="lastServiceDate" className="block text-sm font-medium text-slate-800">
              Last Service Date
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={context.lastServiceUnknown}
                onChange={(e) => {
                  const checked = e.target.checked;
                  onChange({
                    ...context,
                    lastServiceUnknown: checked,
                    lastServiceDate: checked ? '' : context.lastServiceDate,
                  });
                }}
                disabled={hasStarted}
                className="h-4 w-4 rounded border-slate-300 text-violet-700 focus:ring-violet-600"
              />
              <span>Unknown / Never serviced</span>
            </label>
          </div>
          <input
            id="lastServiceDate"
            type="month"
            value={context.lastServiceUnknown ? '' : context.lastServiceDate}
            onChange={(e) =>
              onChange({
                ...context,
                lastServiceDate: e.target.value,
                lastServiceUnknown: false,
              })
            }
            disabled={hasStarted || context.lastServiceUnknown}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-50 disabled:text-slate-400"
          />
        </div>

        {/* Last Filter Replacement Date (Water Purifier only) */}
        {context.applianceType === 'water_purifier' && (
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label htmlFor="lastFilterReplacementDate" className="block text-sm font-medium text-slate-800">
                Last Filter Replacement Date
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={context.lastFilterReplacementUnknown}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    onChange({
                      ...context,
                      lastFilterReplacementUnknown: checked,
                      lastFilterReplacementDate: checked ? '' : context.lastFilterReplacementDate,
                    });
                  }}
                  disabled={hasStarted}
                  className="h-4 w-4 rounded border-slate-300 text-violet-700 focus:ring-violet-600"
                />
                <span>Unknown / Not replaced</span>
              </label>
            </div>
            <input
              id="lastFilterReplacementDate"
              type="month"
              value={context.lastFilterReplacementUnknown ? '' : context.lastFilterReplacementDate}
              onChange={(e) =>
                onChange({
                  ...context,
                  lastFilterReplacementDate: e.target.value,
                  lastFilterReplacementUnknown: false,
                })
              }
              disabled={hasStarted || context.lastFilterReplacementUnknown}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-50 disabled:text-slate-400"
            />
          </div>
        )}

        {/* Current Condition */}
        <div>
          <span className="block text-sm font-medium text-slate-800 mb-2">
            Current Condition
          </span>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="group" aria-label="Current Condition">
            <button
              type="button"
              onClick={() => handleConditionSelect('experiencing_issue')}
              aria-pressed={context.condition === 'experiencing_issue'}
              disabled={hasStarted}
              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 disabled:opacity-70 disabled:cursor-not-allowed ${
                context.condition === 'experiencing_issue'
                  ? 'border-violet-600 bg-violet-50 text-violet-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
              <span className="whitespace-nowrap">Experiencing issue</span>
            </button>

            <button
              type="button"
              onClick={() => handleConditionSelect('normal_maintenance')}
              aria-pressed={context.condition === 'normal_maintenance'}
              disabled={hasStarted}
              className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 disabled:opacity-70 disabled:cursor-not-allowed ${
                context.condition === 'normal_maintenance'
                  ? 'border-violet-600 bg-violet-50 text-violet-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-700" aria-hidden="true" />
              <span className="whitespace-nowrap">Functioning normally</span>
            </button>
          </div>
        </div>

        {/* Symptoms / Maintenance Question */}
        <div>
          <label htmlFor="symptoms" className="block text-sm font-medium text-slate-800 mb-1.5">
            {context.condition === 'normal_maintenance'
              ? 'Maintenance Question or Observations'
              : 'Description of Symptoms'}
          </label>
          <textarea
            id="symptoms"
            rows={4}
            maxLength={1200}
            value={context.symptoms}
            onChange={(e) => updateField('symptoms', e.target.value)}
            disabled={hasStarted}
            placeholder={
              context.condition === 'normal_maintenance'
                ? context.applianceType === 'water_purifier'
                  ? 'Describe how it has been running (e.g., water flow, taste/smell/colour, filter indicator alerts, or whether filter change/service is needed).'
                  : 'Describe how it has been running (e.g., cooling performance, odors, noises, or whether you are deciding if routine servicing is needed).'
                : context.applianceType === 'water_purifier'
                  ? 'Describe what is happening (e.g., low or no water flow, unusual taste/smell/colour, water leakage, not turning on, filter indicator, unusual noise).'
                  : 'Describe what is happening (e.g., not turning on, weak cooling, error code on display, unusual noise, water not draining).'
            }
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/20 disabled:bg-slate-50 disabled:text-slate-600"
          />
          {validationError && (
            <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
              {validationError}
            </p>
          )}
        </div>

        {!hasStarted ? (
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span>{isLoading ? 'Analyzing Appliance Details...' : 'Get AI Assistance'}</span>
            {!isLoading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
          </button>
        ) : (
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            Session active in the advisor panel. Use <strong>Reset Conversation</strong> in the header to assess a different appliance.
          </p>
        )}

        <p className="text-xs leading-relaxed text-slate-500">
          Do not enter personal names, addresses, phone numbers, or invoices.
        </p>
      </form>
    </section>
  );
}
