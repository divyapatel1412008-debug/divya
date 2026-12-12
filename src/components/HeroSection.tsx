import { useState } from 'react';
import { ArrowRight, Plus, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeMode, ThemeSwitch } from './ThemeSwitch';

interface HeroSectionProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onOpenTrial: (defaultTier?: string) => void;
}

interface BillingScenario {
  id: 'api' | 'hybrid' | 'tokens';
  label: string;
  unitName: string;
  baseUnits: number;
  stepUnits: number;
  unitRate: number;
  baseFee: number;
  eventSample: string;
  customerName: string;
}

const SCENARIOS: BillingScenario[] = [
  {
    id: 'api',
    label: 'API Calls',
    unitName: 'requests',
    baseUnits: 1420000,
    stepUnits: 250000,
    unitRate: 0.0004,
    baseFee: 299,
    eventSample: 'meter.track("api.request", { customerId: "cus_91a" })',
    customerName: 'Northwind Logistics',
  },
  {
    id: 'hybrid',
    label: 'Seat + Overage',
    unitName: 'compute hrs',
    baseUnits: 640,
    stepUnits: 120,
    unitRate: 0.45,
    baseFee: 450,
    eventSample: 'meter.track("runner.duration", { seats: 24, region: "eu-1" })',
    customerName: 'Vantage BioSystems',
  },
  {
    id: 'tokens',
    label: 'AI Tokens',
    unitName: '1k tokens',
    baseUnits: 84200,
    stepUnits: 15000,
    unitRate: 0.008,
    baseFee: 199,
    eventSample: 'meter.track("inference.tokens", { model: "prod-v2", qty: 1840 })',
    customerName: 'Sable Legal Cloud',
  },
];

const PROOF_METRICS = [
  { value: '99.99%', label: 'Ingestion uptime SLA' },
  { value: '< 18 ms', label: 'Entitlement check p99' },
  { value: '42 ms', label: 'Invoice rollup latency' },
];

export function HeroSection({ theme, onThemeChange, onOpenTrial }: HeroSectionProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<BillingScenario['id']>('api');
  const [extraClicks, setExtraClicks] = useState<Record<BillingScenario['id'], number>>({
    api: 0,
    hybrid: 0,
    tokens: 0,
  });

  const scenario = SCENARIOS.find((s) => s.id === selectedScenarioId) ?? SCENARIOS[0];
  const currentUnits = scenario.baseUnits + extraClicks[scenario.id] * scenario.stepUnits;
  const usageCost = currentUnits * scenario.unitRate;
  const totalInvoice = scenario.baseFee + usageCost;

  const handleSimulateBatch = () => {
    setExtraClicks((prev) => ({
      ...prev,
      [scenario.id]: prev[scenario.id] + 1,
    }));
  };

  const handleReset = () => {
    setExtraClicks((prev) => ({
      ...prev,
      [scenario.id]: 0,
    }));
  };

  return (
    <section id="top" className="pt-8 pb-20 sm:pt-10 sm:pb-24 lg:pb-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top editorial context bar + accessible above-the-fold ThemeSwitch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-900 dark:text-slate-200">
              Real-time billing infrastructure
            </span>
            <span aria-hidden="true">·</span>
            <span>SOC 2 Type II certified</span>
            <span aria-hidden="true">·</span>
            <span>Multi-region active-active</span>
          </div>

          <ThemeSwitch theme={theme} onChange={onThemeChange} layoutPrefix="hero" />
        </div>

        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-10"
          >
            <div className="space-y-6">
              <h1
                className="font-display font-bold tracking-tight leading-[1.06] text-slate-950 dark:text-white text-balance max-w-xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Meter every event. Bill with zero drift.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-[54ch] dark:tracking-[0.005em]">
                Kestrel ingests high-volume product usage, enforces customer entitlements in real
                time, and generates audit-ready invoices without custom billing scripts.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenTrial('Growth')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Start 14-Day Trial</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Explore Pricing
                </a>
              </div>
            </div>

            {/* Proof Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-mono tabular-nums text-xl sm:text-2xl font-medium text-slate-950 dark:text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Live Metering & Invoice Console */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full lg:h-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] p-5 sm:p-7 flex flex-col justify-between gap-6">
              {/* Console Header + Segmented Scenario Switcher */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Interactive Metering Preview
                    </p>
                    <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
                      {scenario.customerName}
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Billing model scenarios"
                    className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#181C27] border border-slate-200/80 dark:border-slate-800"
                  >
                    {SCENARIOS.map((item) => {
                      const active = item.id === selectedScenarioId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedScenarioId(item.id)}
                          className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'text-slate-950 dark:text-white'
                              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-model-tab"
                              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                              className="absolute inset-0 rounded-md bg-white dark:bg-[#242938] shadow-xs"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live SDK Event Snippet */}
                <div className="rounded-lg bg-slate-50 dark:bg-[#0B0D14] px-4 py-3 border border-slate-200/70 dark:border-slate-800/90 overflow-x-auto">
                  <code className="font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {scenario.eventSample}
                  </code>
                </div>
              </div>

              {/* Itemized Cycle Ledger */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="divide-y divide-slate-200/80 dark:divide-slate-800/80"
                >
                  <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Base Platform Commitment</span>
                    <span className="font-mono tabular-nums font-medium text-slate-950 dark:text-slate-100">
                      ${scenario.baseFee.toFixed(2)}
                    </span>
                  </div>

                  <div className="py-3.5 flex items-center justify-between gap-4 text-sm">
                    <div>
                      <span className="text-slate-600 dark:text-slate-400">Metered Usage</span>
                      <span className="block font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {currentUnits.toLocaleString()} {scenario.unitName} × ${scenario.unitRate}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums font-medium text-slate-950 dark:text-slate-100">
                      ${usageCost.toFixed(2)}
                    </span>
                  </div>

                  <div className="pt-4 pb-1 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="text-sm font-semibold text-slate-950 dark:text-white">
                        Current Cycle Total
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        December 1 – December 31 · Reconciled live
                      </span>
                    </div>
                    <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-blue-600 dark:text-blue-400">
                      ${totalInvoice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Simulation Controls */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleSimulateBatch}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 dark:text-blue-300 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 border border-blue-200/80 dark:border-blue-800/70 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Simulate +{scenario.stepUnits.toLocaleString()} {scenario.unitName}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  disabled={extraClicks[scenario.id] === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
