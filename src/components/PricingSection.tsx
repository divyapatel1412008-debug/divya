import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export type BillingCadence = 'monthly' | 'annual';

interface PricingSectionProps {
  onSelectPlan: (tierName: string, cadence: BillingCadence) => void;
}

interface PricingTier {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  tagline: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  includedEvents: string;
  overageRate: string;
  ctaLabel: string;
  featured?: boolean;
  highlights: string[];
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For early product teams shipping usage-based pricing for the first time.',
    monthlyPrice: 99,
    annualPrice: 79,
    includedEvents: '500k events / mo included',
    overageRate: '$0.25 per additional 10k events',
    ctaLabel: 'Start Starter Trial',
    highlights: [
      'Up to 500,000 metered events monthly',
      '3 active pricing plans & rate cards',
      'Stripe & ACH invoice sync',
      'Real-time customer usage widgets',
      'Email support within 1 business day',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'For scaling B2B SaaS teams running hybrid seats, overages, and credits.',
    monthlyPrice: 349,
    annualPrice: 279,
    includedEvents: '5M events / mo included',
    overageRate: '$0.12 per additional 10k events',
    ctaLabel: 'Start Growth Trial',
    featured: true,
    highlights: [
      'Up to 5,000,000 metered events monthly',
      'Unlimited pricing models & prepaid credits',
      'Sub-20 ms edge entitlement checks',
      'Historical price-change backtesting',
      'Automated NetSuite & QuickBooks journals',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For multi-entity software organizations with custom SLAs and compliance.',
    monthlyPrice: null,
    annualPrice: null,
    includedEvents: '50M+ events / mo contracted',
    overageRate: 'Volume-discounted committed tiers',
    ctaLabel: 'Contact Sales',
    highlights: [
      'Dedicated multi-region ingestion cluster',
      'Custom enterprise contract & ramp schedules',
      'SAML SSO, SCIM & granular RBAC',
      '7-year immutable ledger audit archive',
      'Dedicated solutions engineer & 99.99% SLA',
    ],
  },
];

interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  enterprise: string | boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Included metered events',
    starter: '500k / mo',
    growth: '5M / mo',
    enterprise: '50M+ / mo',
  },
  {
    feature: 'Entitlement edge latency SLA',
    starter: '< 35 ms',
    growth: '< 18 ms',
    enterprise: '< 12 ms dedicated',
  },
  {
    feature: 'Prepaid credit burndown & rollover',
    starter: false,
    growth: true,
    enterprise: true,
  },
  {
    feature: 'Historical pricing replay simulation',
    starter: '30-day window',
    growth: '12-month window',
    enterprise: 'Full archive',
  },
  {
    feature: 'Automated tax & multi-currency FX',
    starter: 'US & EU',
    growth: '42 currencies',
    enterprise: 'Global + custom entities',
  },
  {
    feature: 'ERP & revenue recognition export',
    starter: 'CSV / Webhook',
    growth: 'NetSuite & QuickBooks',
    enterprise: 'ASC 606 / IFRS 15',
  },
  {
    feature: 'Security & access controls',
    starter: 'SOC 2 Type II',
    growth: 'SOC 2 + Role permissions',
    enterprise: 'SAML SSO, SCIM & HIPAA',
  },
];

const VOLUME_PRESETS = [
  { label: '1M', eventsMillions: 1 },
  { label: '5M', eventsMillions: 5 },
  { label: '15M', eventsMillions: 15 },
  { label: '30M', eventsMillions: 30 },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [cadence, setCadence] = useState<BillingCadence>('annual');
  const [volumeMillions, setVolumeMillions] = useState<number>(5);

  // Growth plan estimator: base includes 5M events; extra 10k events cost $0.12 ($12 per million)
  const growthBase = cadence === 'annual' ? 279 : 349;
  const overageMillions = Math.max(0, volumeMillions - 5);
  const estimatedGrowthTotal = growthBase + overageMillions * 12;

  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Billing Cadence Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
              Transparent Pricing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
              Predictable infrastructure pricing that scales with your volume
            </h2>
          </motion.div>

          {/* Segmented Monthly / Annual Toggle */}
          <div className="flex flex-col sm:items-end gap-2">
            <div
              role="group"
              aria-label="Billing cycle"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-200/75 dark:bg-[#161A25] border border-slate-200 dark:border-slate-800"
            >
              <button
                type="button"
                onClick={() => setCadence('monthly')}
                aria-pressed={cadence === 'monthly'}
                className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  cadence === 'monthly'
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {cadence === 'monthly' && (
                  <motion.span
                    layoutId="billing-cadence-pill"
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-[#242938] shadow-xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">Monthly</span>
              </button>

              <button
                type="button"
                onClick={() => setCadence('annual')}
                aria-pressed={cadence === 'annual'}
                className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  cadence === 'annual'
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {cadence === 'annual' && (
                  <motion.span
                    layoutId="billing-cadence-pill"
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 rounded-md bg-white dark:bg-[#242938] shadow-xs"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">Annual · Save 20%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Volume Estimator Strip */}
        <div className="mb-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">
              Estimate your Growth plan monthly spend
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Slide or pick your monthly metered events to preview included allowance and overages.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1.5">
              {VOLUME_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setVolumeMillions(preset.eventsMillions)}
                  className={`px-3 py-1.5 text-xs font-mono tabular-nums font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    volumeMillions === preset.eventsMillions
                      ? 'bg-blue-600 text-white dark:bg-blue-500'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#181C27] dark:text-slate-300 dark:hover:bg-[#232838]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 min-w-[200px]">
              <input
                aria-label="Monthly metered events in millions"
                type="range"
                min={1}
                max={40}
                step={1}
                value={volumeMillions}
                onChange={(e) => setVolumeMillions(Number(e.target.value))}
                className="w-full accent-blue-600 dark:accent-blue-500 cursor-pointer"
              />
              <span className="font-mono tabular-nums text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                {volumeMillions}M events
              </span>
            </div>

            <div className="sm:pl-4 sm:border-l sm:border-slate-200 dark:sm:border-slate-800 flex items-baseline gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">Est.</span>
              <span className="font-mono tabular-nums text-xl font-semibold text-blue-600 dark:text-blue-400">
                ${estimatedGrowthTotal.toLocaleString()}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">/ mo</span>
            </div>
          </div>
        </div>

        {/* 3-Tier Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, index) => {
            const activePrice =
              cadence === 'annual' ? tier.annualPrice : tier.monthlyPrice;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-colors ${
                  tier.featured
                    ? 'bg-white dark:bg-[#131724] border-2 border-blue-600 dark:border-blue-500'
                    : 'bg-white dark:bg-[#11141D] border border-slate-200 dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed min-h-[42px]">
                    {tier.tagline}
                  </p>

                  {/* Price Figure */}
                  <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
                    <div className="h-12 flex items-baseline gap-2 overflow-hidden">
                      <AnimatePresence mode="wait">
                        {activePrice !== null ? (
                          <motion.div
                            key={`${tier.id}-${cadence}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-baseline gap-1.5"
                          >
                            <span className="font-mono tabular-nums text-4xl font-semibold text-slate-950 dark:text-white">
                              ${activePrice}
                            </span>
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                              / month
                            </span>
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`${tier.id}-custom`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="font-display text-3xl font-bold text-slate-950 dark:text-white"
                          >
                            Custom
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-2 space-y-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      <p>{tier.includedEvents}</p>
                      <p>{tier.overageRate}</p>
                    </div>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
                    {tier.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <Check
                          className="w-4 h-4 mt-0.5 text-blue-600 dark:text-blue-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier.name, cadence)}
                    className={`w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      tier.featured
                        ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
              Plan Specifications &amp; SLA Matrix
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151926] text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th scope="col" className="py-3.5 px-6 w-[40%]">
                    Capability
                  </th>
                  <th scope="col" className="py-3.5 px-6 w-[20%]">
                    Starter
                  </th>
                  <th scope="col" className="py-3.5 px-6 w-[20%] text-blue-600 dark:text-blue-400">
                    Growth
                  </th>
                  <th scope="col" className="py-3.5 px-6 w-[20%]">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-slate-50/60 dark:hover:bg-[#161A26]/70 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-medium text-slate-900 dark:text-slate-100">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-6 font-mono tabular-nums text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CellValue value={row.starter} />
                    </td>
                    <td className="py-3.5 px-6 font-mono tabular-nums text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-medium">
                      <CellValue value={row.growth} />
                    </td>
                    <td className="py-3.5 px-6 font-mono tabular-nums text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CellValue value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CellValue({ value }: { value: string | boolean }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-sans">
        <Check className="w-4 h-4" aria-hidden="true" />
        <span>Included</span>
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 text-slate-400 dark:text-slate-500 font-sans">
        <Minus className="w-4 h-4" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span>{value}</span>;
}
