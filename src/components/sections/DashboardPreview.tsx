import { useState } from 'react';
import {
  TrendingUp,
  Sparkles,
  ArrowUpRight,
  Download,
  RefreshCw,
} from 'lucide-react';
import { DASHBOARD_METRICS, REVENUE_CHART_DATA } from '../../data/siteData';
import { TiltCard } from '../ui/TiltCard';

type Timeframe = '7D' | '30D' | '12M';

const MULTIPLIERS: Record<Timeframe, number> = {
  '7D': 0.28,
  '30D': 1,
  '12M': 11.4,
};

export function DashboardPreview() {
  const [timeframe, setTimeframe] = useState<Timeframe>('30D');
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 600);
  };

  const scale = MULTIPLIERS[timeframe];

  return (
    <section id="dashboard" className="bg-transparent py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Interactive UI Component
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Real-time financial command center
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Toggle timeframes and test live state transitions built with clean React hooks and TypeScript.
          </p>
        </div>

        {/* Frosted Cosmic Glass Window */}
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950/65 shadow-2xl shadow-indigo-950/50 backdrop-blur-xl">
          {/* Top Window Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/5 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-2 rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                app.finpulse.ai/overview
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-white/15 bg-slate-900/80 p-0.5">
                {(['7D', '30D', '12M'] as Timeframe[]).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      timeframe === tf
                        ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>

              <button
                onClick={handleSync}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin text-cyan-400' : ''}`} />
                <span className="hidden sm:inline">Sync Ledger</span>
              </button>
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="p-4 sm:p-6 lg:p-8">
            {/* 3D Tilt KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DASHBOARD_METRICS.map((metric) => (
                <TiltCard
                  key={metric.id}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md"
                >
                  <p className="text-xs font-medium text-slate-400">{metric.label}</p>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="text-2xl font-bold tracking-tight text-white">
                      {metric.value}
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                      {metric.change}
                    </span>
                  </div>
                </TiltCard>
              ))}
            </div>

            {/* Chart & AI Copilot Split */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Glowing Revenue Bar Chart */}
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Revenue vs. AI Forecast ({timeframe})
                    </h3>
                    <p className="text-xs text-slate-400">
                      Actual recognized revenue compared against predictive model
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <span className="flex items-center gap-1.5 text-slate-200">
                      <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" />
                      Actual
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500/40" />
                      AI Forecast
                    </span>
                  </div>
                </div>

                {/* Responsive Neon Bars */}
                <div className="mt-8 grid h-52 grid-cols-7 items-end gap-2 sm:gap-4 pt-4 border-b border-white/10 pb-2">
                  {REVENUE_CHART_DATA.map((item) => {
                    const actualHeight = Math.min(100, Math.round((item.revenue / 135) * 100));
                    const forecastHeight = Math.min(100, Math.round((item.forecast / 135) * 100));
                    const displayAmount = Math.round(item.revenue * scale);

                    return (
                      <div
                        key={item.month}
                        className="group relative flex h-full flex-col items-center justify-end"
                      >
                        <div className="pointer-events-none absolute -top-7 rounded border border-cyan-400/30 bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-cyan-300 opacity-0 transition-opacity group-hover:opacity-100">
                          ${displayAmount}k
                        </div>

                        <div className="flex h-full w-full items-end justify-center gap-1">
                          <div
                            style={{ height: `${actualHeight}%` }}
                            className="w-full max-w-[18px] rounded-t-md bg-gradient-to-t from-indigo-600 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.35)] transition-all duration-300"
                          />
                          <div
                            style={{ height: `${forecastHeight}%` }}
                            className="w-full max-w-[18px] rounded-t-md bg-indigo-500/30 transition-all duration-300"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2 grid grid-cols-7 text-center text-xs font-medium text-slate-400">
                  {REVENUE_CHART_DATA.map((item) => (
                    <span key={item.month}>{item.month}</span>
                  ))}
                </div>
              </div>

              {/* AI Copilot Insight Panel */}
              <TiltCard className="flex flex-col justify-between rounded-xl border border-indigo-400/30 bg-gradient-to-b from-indigo-950/60 to-slate-900/70 p-5 sm:p-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 px-2.5 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>AI Copilot Insight</span>
                  </div>

                  <h4 className="mt-4 text-base font-bold text-white">
                    Expansion MRR surged +22% this cycle
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Enterprise annual upgrades reduced net burn by $3,100. Projected cash runway extended by 4.2 months automatically.
                  </p>

                  <div className="mt-5 space-y-2.5 rounded-lg border border-white/10 bg-white/[0.04] p-3.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Confidence Score</span>
                      <span className="font-bold text-emerald-400">98.4%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Anomaly Risk</span>
                      <span className="font-semibold text-white">Low (0 flags)</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSync}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <TrendingUp className="h-4 w-4 text-cyan-400" />
                  Recalculate Model
                  Recalculate Model
                  <Download className="ml-auto h-3.5 w-3.5 text-slate-400" />
                </button>
              </TiltCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
