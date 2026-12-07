import { Activity, Globe, Code2, Share2 } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#040714]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white">
                <Activity className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.heroSubtitle}
            </p>
            <div className="mt-6 flex items-center gap-4 text-slate-400">
              <a
                href="#dashboard"
                aria-label="Repository"
                className="rounded-lg p-2 transition-colors hover:bg-white/10 hover:text-cyan-400"
              >
                <Code2 className="h-5 w-5" />
              </a>
              <a
                href="#features"
                aria-label="Website"
                className="rounded-lg p-2 transition-colors hover:bg-white/10 hover:text-cyan-400"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#pricing"
                aria-label="Share"
                className="rounded-lg p-2 transition-colors hover:bg-white/10 hover:text-cyan-400"
              >
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#dashboard" className="hover:text-cyan-400">
                  Interactive Dashboard
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-cyan-400">
                  AI Capabilities
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-cyan-400">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-cyan-400">
                  Developer FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              AI-Ready Stack
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>React 19 + TypeScript</li>
              <li>Tailwind CSS v4</li>
              <li>.cursorrules Included</li>
              <li>CLAUDE.md Context Ready</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. Crafted by LayoutArtist.
          </p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
