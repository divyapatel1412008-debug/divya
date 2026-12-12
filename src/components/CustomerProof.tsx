import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';

interface CaseStudy {
  company: string;
  location: string;
  image: string;
  imageAlt: string;
  metricValue: string;
  metricContext: string;
  quote: string;
  authorName: string;
  authorRole: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    company: 'Veridian Ledger',
    location: 'Fintech Infrastructure · San Francisco',
    image: '/src/assets/images/customer_story_fintech_1797082257309.jpg',
    imageAlt:
      'Two Veridian Ledger engineers analyzing metering charts at a sunlit architectural workstation',
    metricValue: '-68%',
    metricContext: 'Billing engineering hours in 90 days',
    quote:
      'Before Kestrel, two senior backend engineers spent every month-end reconciling webhook drops against Stripe invoices. After migrating 140M monthly API events onto Kestrel, invoice close runs automatically in eleven minutes.',
    authorName: 'Hannah Park',
    authorRole: 'VP of Engineering, Veridian Ledger',
  },
  {
    company: 'Kaltex Compute',
    location: 'Cloud Infrastructure · Berlin',
    image: '/src/assets/images/customer_story_cloud_1797082257168.jpg',
    imageAlt:
      'Kaltex Compute operations engineering team inside a glass-walled briefing room',
    metricValue: '+22%',
    metricContext: 'Net revenue retention across 2 quarters',
    quote:
      'Flat seat tiers left GPU bursts unbilled and forced manual contract amendments. Moving to Kestrel hybrid seat-plus-second metering let enterprise accounts burst immediately with clear daily usage transparency.',
    authorName: 'Lukas Weber',
    authorRole: 'Head of Platform Finance, Kaltex Compute',
  },
];

export function CustomerProof() {
  return (
    <section
      id="customers"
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
            Customer Evidence
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
            Verified outcomes from production engineering teams
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASE_STUDIES.map((study, index) => (
            <motion.article
              key={study.company}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
                  <SafeImage
                    src={study.image}
                    alt={study.imageAlt}
                    fallbackTitle={study.company}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                        {study.company}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {study.location}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-mono tabular-nums text-2xl font-semibold text-blue-600 dark:text-blue-400">
                        {study.metricValue}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {study.metricContext}
                      </p>
                    </div>
                  </div>

                  <blockquote className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    “{study.quote}”
                  </blockquote>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 border-t border-slate-200/80 dark:border-slate-800/80 text-sm">
                <span className="font-semibold text-slate-950 dark:text-white">
                  {study.authorName}
                </span>
                <span className="text-slate-400 mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600 dark:text-slate-400">{study.authorRole}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
