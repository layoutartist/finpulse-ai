import { ArrowRight, Sparkles, CheckCircle2, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteData';

interface HeroProps {
  onOpenDemo: () => void;
}

export function Hero({ onOpenDemo }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-transparent pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Glowing AI Pill Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-indigo-950/60 px-4 py-1.5 text-xs font-semibold text-cyan-300 shadow-lg shadow-indigo-950/50 backdrop-blur-md sm:text-sm">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span>{SITE_CONFIG.heroBadge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {SITE_CONFIG.heroTitle}{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
              {SITE_CONFIG.heroHighlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {SITE_CONFIG.heroSubtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={onOpenDemo}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-600/30 transition-all hover:scale-[1.02] hover:brightness-110 sm:w-auto sm:text-base"
            >
              {SITE_CONFIG.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#dashboard"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/40 hover:bg-white/10 sm:w-auto sm:text-base"
            >
              <Terminal className="h-4 w-4 text-cyan-400" />
              {SITE_CONFIG.secondaryCta}
            </a>
          </div>

          {/* Trust & Tech Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              <span>React 19 & TypeScript</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              <span>Tailwind CSS v4</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" />
              <span>.cursorrules + CLAUDE.md</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
