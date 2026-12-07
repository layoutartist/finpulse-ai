import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteData';

interface DemoModalProps {
  isOpen: boolean;
  selectedPlan: string | null;
  onClose: () => void;
}

export function DemoModal({ isOpen, selectedPlan, onClose }: DemoModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setEmail('');
    setCompany('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-indigo-400/30 bg-slate-950/95 p-6 shadow-2xl shadow-indigo-950/80 sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">
              Workspace Ready!
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              We sent an interactive sandbox link to{' '}
              <span className="font-semibold text-cyan-300">{email}</span>
              {selectedPlan ? ` for the ${selectedPlan} plan` : ''}.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110"
            >
              Back to Preview
            </button>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-indigo-950/70 px-3 py-1 text-xs font-semibold text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{selectedPlan ? `${selectedPlan} Plan` : 'Interactive Sandbox'}</span>
            </div>

            <h3 className="mt-3 text-2xl font-bold text-white">
              Start with {SITE_CONFIG.brandName}
            </h3>
            <p className="mt-1.5 text-sm text-slate-300">
              Enter your work details to test the live AI financial workspace.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@company.com"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-300">
                  Company Name
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Financial Inc."
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all hover:brightness-110"
              >
                {selectedPlan ? `Continue with ${selectedPlan}` : 'Launch Live Sandbox'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
