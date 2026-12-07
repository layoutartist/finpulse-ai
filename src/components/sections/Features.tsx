import {
  Sparkles,
  ShieldCheck,
  Zap,
  Layers,
  BarChart3,
  Code2,
} from 'lucide-react';
import { FEATURES_LIST, type FeatureItem } from '../../data/siteData';
import { TiltCard } from '../ui/TiltCard';

const ICON_MAP: Record<FeatureItem['icon'], React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  zap: Zap,
  layers: Layers,
  chart: BarChart3,
  code: Code2,
};

export function Features() {
  return (
    <section id="features" className="bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Modular Capabilities
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Engineered for speed, clarity, and AI workflows
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Every block is built as an isolated TypeScript component so you can ship faster with Cursor, v0, or Lovable.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_LIST.map((feature) => {
            const IconComponent = ICON_MAP[feature.icon];

            return (
              <TiltCard
                key={feature.id}
                className="group rounded-2xl border border-white/15 bg-slate-950/60 p-6 backdrop-blur-xl transition-colors hover:border-cyan-400/40"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/20 text-cyan-400 ring-1 ring-indigo-400/30 transition-colors group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-cyan-500 group-hover:text-white">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
