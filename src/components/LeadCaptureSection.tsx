import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function LeadCaptureSection() {
  const [email, setEmail] = useState('');
  const [companyVolume, setCompanyVolume] = useState('1M – 10M events/mo');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="py-20 sm:py-24 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141D] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-3">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Architecture Review
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance">
              Migrating custom billing scripts? Schedule a 30-minute schema review.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[50ch]">
              Talk directly with a billing systems engineer—no sales qualifier calls. Receive a
              custom event taxonomy and migration checklist.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Review request confirmed</span>
                </div>
                <p className="text-sm text-emerald-900/80 dark:text-emerald-200/80">
                  We sent calendar availability and our metering schema workbook to{' '}
                  <span className="font-mono font-medium">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail('');
                  }}
                  className="pt-2 text-xs font-medium text-emerald-800 dark:text-emerald-300 underline underline-offset-4 cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-[#FAFAFC] dark:bg-[#090B10] text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-volume"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Monthly event volume
                    </label>
                    <select
                      id="lead-volume"
                      value={companyVolume}
                      onChange={(e) => setCompanyVolume(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-[#FAFAFC] dark:bg-[#090B10] text-slate-950 dark:text-white"
                    >
                      <option>Under 1M events/mo</option>
                      <option>1M – 10M events/mo</option>
                      <option>10M – 50M events/mo</option>
                      <option>50M+ events/mo</option>
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Request Architecture Review
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
