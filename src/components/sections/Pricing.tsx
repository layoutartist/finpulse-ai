import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PRICING_PLANS } from '../../data/siteData';
import { TiltCard } from '../ui/TiltCard';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

export function Pricing({ onSelectPlan }: PricingProps) {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Transparent Pricing
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Scale from MVP to enterprise intelligence
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Switch between monthly and annual billing. Every plan includes full API & AI Copilot access.
          </p>

          {/* Cosmic Billing Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-slate-950/70 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                !yearly
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                yearly
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Yearly
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  yearly
                    ? 'bg-white/20 text-white'
                    : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* 3D Pricing Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <TiltCard
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 backdrop-blur-xl sm:p-8 ${
                  plan.popular
                    ? 'border-cyan-400/60 bg-indigo-950/70 shadow-2xl shadow-indigo-600/25 ring-1 ring-cyan-400/50'
                    : 'border-white/15 bg-slate-950/60'
                }`}
              >
                {plan.popular && (
                  <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-3.5 py-1 text-xs font-bold text-white shadow-md">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-300">{plan.description}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight text-white">
                      ${price}
                    </span>
                    <span className="text-sm font-medium text-slate-400">/month</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    {yearly ? 'Billed annually' : 'Billed monthly'}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`mt-8 w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg shadow-indigo-600/30 hover:brightness-110'
                      : 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
