import { ThemeMode, ThemeSwitch } from './ThemeSwitch';

interface FooterProps {
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
}

export function Footer({ theme, onThemeChange }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white"
            >
              Kestrel
            </a>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
              Usage metering, plan entitlements, and automated revenue infrastructure for software
              companies.
            </p>
            <div className="pt-1">
              <ThemeSwitch theme={theme} onChange={onThemeChange} layoutPrefix="footer" />
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <p className="font-semibold text-slate-950 dark:text-white">Product</p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#capabilities" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Architecture
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-semibold text-slate-950 dark:text-white">Company</p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#customers" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Customers
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Security &amp; SOC 2
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@kestrelbilling.example" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-semibold text-slate-950 dark:text-white">Legal</p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li>
                  <a href="#top" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-slate-950 dark:hover:text-white transition-colors">
                    DPA
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 Kestrel Systems Inc. All rights reserved.</p>
          <p>San Francisco · Berlin</p>
        </div>
      </div>
    </footer>
  );
}
