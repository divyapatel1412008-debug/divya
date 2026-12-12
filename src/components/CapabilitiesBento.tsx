import { useState } from 'react';
import { AlertTriangle, Check, Copy, ShieldCheck, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';

type SdkLang = 'ts' | 'py' | 'go';
type TaxRegion = 'us' | 'eu' | 'uk';

const SDK_SNIPPETS: Record<SdkLang, { label: string; code: string }> = {
  ts: {
    label: 'TypeScript',
    code: `await kestrel.events.ingest({\n  idempotencyKey: req.id,\n  customerId: "cus_8402",\n  event: "vector.query",\n  properties: { dimensions: 1536, region: "us-east" }\n});`,
  },
  py: {
    label: 'Python',
    code: `kestrel.events.ingest(\n  idempotency_key=request.id,\n  customer_id="cus_8402",\n  event="vector.query",\n  properties={"dimensions": 1536, "region": "us-east"}\n)`,
  },
  go: {
    label: 'Go',
    code: `client.Events.Ingest(ctx, kestrel.EventParams{\n  IdempotencyKey: reqID,\n  CustomerID:     "cus_8402",\n  Event:          "vector.query",\n  Properties:     map[string]any{"dimensions": 1536},\n})`,
  },
};

const TAX_PROFILES: Record<TaxRegion, { label: string; rateLabel: string; net: number; tax: number }> = {
  us: { label: 'US Sales Tax', rateLabel: '8.25% CA Nexus', net: 1420.0, tax: 117.15 },
  eu: { label: 'EU VAT', rateLabel: '19.0% DE Reverse', net: 1420.0, tax: 269.8 },
  uk: { label: 'UK VAT', rateLabel: '20.0% Standard', net: 1420.0, tax: 284.0 },
};

export function CapabilitiesBento() {
  const [sdkLang, setSdkLang] = useState<SdkLang>('ts');
  const [copied, setCopied] = useState(false);
  const [quotaPercent, setQuotaPercent] = useState(72);
  const [taxRegion, setTaxRegion] = useState<TaxRegion>('us');

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(SDK_SNIPPETS[sdkLang].code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const quotaState =
    quotaPercent < 85
      ? {
          status: 'Within Allowance',
          description: 'Customer requests pass without interruption.',
          icon: ShieldCheck,
          toneClass: 'text-emerald-700 dark:text-emerald-400',
        }
      : quotaPercent < 100
      ? {
          status: 'Soft Alert Dispatched',
          description: 'Webhook triggered at 85% threshold; overage billing active.',
          icon: AlertTriangle,
          toneClass: 'text-amber-700 dark:text-amber-400',
        }
      : {
          status: 'Hard Cap Enforced',
          description: 'Edge gate returns HTTP 429 until plan upgrade completes.',
          icon: XCircle,
          toneClass: 'text-rose-700 dark:text-rose-400',
        };

  const QuotaIcon = quotaState.icon;
  const activeTax = TAX_PROFILES[taxRegion];

  return (
    <section
      id="capabilities"
      className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
            Platform Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Built for pricing models that evolve every quarter
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Ship hybrid subscriptions, tiered volume curves, and prepaid credits from a single
            idempotent event stream.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 01: High-Throughput Event Ingestion */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                  01. High-Throughput Event Ingestion
                </h3>

                <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#181C27]">
                  {(Object.keys(SDK_SNIPPETS) as SdkLang[]).map((lang) => {
                    const active = sdkLang === lang;
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setSdkLang(lang)}
                        className={`relative px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'text-slate-950 dark:text-white'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="sdk-lang-pill"
                            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0 rounded-md bg-white dark:bg-[#242938] shadow-xs"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{SDK_SNIPPETS[lang].label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[58ch]">
                Stream raw product events with deterministic deduplication keys. Retry safely from
                background workers or edge functions without double-charging customers.
              </p>
            </div>

            <div className="relative rounded-lg bg-slate-50 dark:bg-[#0B0D14] border border-slate-200/80 dark:border-slate-800/80 p-4">
              <button
                type="button"
                onClick={handleCopySnippet}
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white bg-white dark:bg-[#181C27] border border-slate-200 dark:border-slate-700 rounded-md transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <pre className="font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200 overflow-x-auto pr-16">
                <code>{SDK_SNIPPETS[sdkLang].code}</code>
              </pre>
            </div>
          </motion.article>

          {/* Card 02: Real-Time Entitlement Gate */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                02. Real-Time Entitlement Gate
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Check feature flags and metered quotas at the edge before executing expensive jobs.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
              <div className="flex items-center justify-between text-xs font-medium">
                <label htmlFor="quota-slider" className="text-slate-600 dark:text-slate-400">
                  Simulate Monthly Quota Usage
                </label>
                <span className="font-mono tabular-nums text-slate-950 dark:text-white">
                  {quotaPercent}%
                </span>
              </div>

              <input
                id="quota-slider"
                type="range"
                min={20}
                max={100}
                step={5}
                value={quotaPercent}
                onChange={(e) => setQuotaPercent(Number(e.target.value))}
                className="w-full accent-blue-600 dark:accent-blue-500 cursor-pointer"
              />

              <div className="pt-2 space-y-1">
                <div className={`inline-flex items-center gap-2 text-sm font-semibold ${quotaState.toneClass}`}>
                  <QuotaIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{quotaState.status}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {quotaState.description}
                </p>
              </div>
            </div>
          </motion.article>

          {/* Card 03: Automated Reconciliation & Tax */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                03. Automated Reconciliation &amp; Tax
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Prorate mid-cycle upgrades down to the second and sync double-entry journal lines
                directly to your ERP.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(TAX_PROFILES) as TaxRegion[]).map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setTaxRegion(region)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      taxRegion === region
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#181C27] dark:text-slate-300 dark:hover:bg-[#232838]'
                    }`}
                  >
                    {TAX_PROFILES[region].label}
                  </button>
                ))}
              </div>

              <div className="space-y-2 text-sm pt-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Net Usage Subtotal</span>
                  <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    ${activeTax.net.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">{activeTax.rateLabel}</span>
                  <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    ${activeTax.tax.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800/70 font-semibold">
                  <span className="text-slate-950 dark:text-white">Ledger Total</span>
                  <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">
                    ${(activeTax.net + activeTax.tax).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Card 04 / Architecture Feature Showcase */}
          <motion.article
            id="architecture"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[320px] flex items-end"
          >
            <div className="absolute inset-0">
              <SafeImage
                src="/src/assets/images/hero_saas_workspace_1797082256222.jpg"
                alt="Modern Kestrel engineering studio with natural glass daylight and focused systems engineers"
                fallbackTitle="04. Deterministic Replay Architecture"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/15"
                aria-hidden="true"
              />
            </div>

            <div className="relative z-10 p-6 sm:p-8 space-y-2 max-w-xl text-white">
              <p className="text-xs font-medium text-blue-300">
                04. Deterministic Replay Architecture
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
                Backtest new pricing tiers on historical traffic before shipping
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Replay 12 months of production meter events against candidate rate cards in under 60
                seconds to forecast margin impact accurately.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
