import { useEffect, useState } from 'react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';

interface MascotMessage {
  section: string;
  text: string;
}

const SECTION_PHRASES: Record<string, string[]> = {
  hero: [
    'Welcome! Hover over the stars behind me — they follow your energy ✨',
    'Hi! I am Lumi, your AI financial guide. Scroll down to see the magic!',
  ],
  dashboard: [
    'Ooh, live metrics! Try switching 7D, 30D, and 12M timeframes!',
    'Revenue up +18.4%! My neural engine predicts smooth sailing ahead 🚀',
  ],
  features: [
    'Every card here is modular — copy-paste ready for Cursor & v0!',
    'Zero bloat, pure TypeScript magic under the hood ⚡',
  ],
  pricing: [
    'Psst! Toggle Yearly billing to unlock an instant 20% discount 💎',
    'Growth Pro is our founders’ favorite for scaling fast!',
  ],
  faq: [
    'Got questions? Click any row or ask me anything in the demo!',
    'Built with .cursorrules & CLAUDE.md so AI builds with you 🧠',
  ],
};

export function AiMascot() {
  const [visible, setVisible] = useState(true);
  const [side, setSide] = useState<'left' | 'right'>('right');
  const [muted, setMuted] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [currentPhrase, setCurrentPhrase] = useState<MascotMessage>({
    section: 'hero',
    text: SECTION_PHRASES.hero[0],
  });

  // Track cursor to move mascot pupils
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 6;
      const ny = (e.clientY / window.innerHeight - 0.5) * 5;
      setEyeOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Detect active scroll section and update phrase
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.4;
      const sections = ['faq', 'pricing', 'features', 'dashboard'];
      let active = 'hero';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          active = id;
          break;
        }
      }

      setCurrentPhrase((prev) => {
        if (prev.section === active) return prev;
        const pool = SECTION_PHRASES[active] || SECTION_PHRASES.hero;
        return {
          section: active,
          text: pool[Math.floor(Math.random() * pool.length)],
        };
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Periodically peek from left or right edge of screen
  useEffect(() => {
    const interval = setInterval(() => {
      if (muted) return;
      setVisible(false);
      setTimeout(() => {
        setSide((prev) => (prev === 'right' ? 'left' : 'right'));
        setVisible(true);
      }, 900);
    }, 14000);

    return () => clearInterval(interval);
  }, [muted]);

  const handleMascotClick = () => {
    const pool = SECTION_PHRASES[currentPhrase.section] || SECTION_PHRASES.hero;
    const nextText = pool.find((t) => t !== currentPhrase.text) || pool[0];
    setCurrentPhrase({ ...currentPhrase, text: nextText });
    setVisible(true);
  };

  const isRight = side === 'right';

  return (
    <div
      className={`fixed bottom-5 z-50 flex items-end gap-3 transition-all duration-700 ease-out ${
        isRight ? 'right-3 sm:right-6 flex-row' : 'left-3 sm:left-6 flex-row-reverse'
      } ${
        visible
          ? 'translate-x-0 opacity-100'
          : isRight
          ? 'translate-x-36 opacity-0'
          : '-translate-x-36 opacity-0'
      }`}
    >
      {/* Speech Bubble */}
      {!muted && (
        <div className="relative max-w-[220px] sm:max-w-[260px] rounded-2xl border border-indigo-400/30 bg-slate-900/90 p-3.5 text-xs leading-relaxed text-slate-100 shadow-2xl shadow-indigo-950/60 backdrop-blur-md">
          <div className="mb-1 flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-cyan-400">
            <span className="flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Lumi AI Guide
            </span>
            <button
              type="button"
              onClick={() => setMuted(true)}
              className="rounded p-0.5 text-slate-400 hover:text-white"
              title="Minimize Lumi"
            >
              <VolumeX className="h-3.5 w-3.5" />
            </button>
          </div>
          <p>{currentPhrase.text}</p>
        </div>
      )}

      {/* Magical Floating Character (SVG) */}
      <button
        type="button"
        onClick={() => {
          if (muted) setMuted(false);
          else handleMascotClick();
        }}
        title={muted ? 'Wake up Lumi' : 'Click Lumi for a tip!'}
        className="group relative flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center focus:outline-none"
      >
        {/* Outer Aura Glow */}
        <span className="absolute inset-1 animate-ping rounded-full bg-indigo-500/20 duration-1000" />
        <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-600/40 via-cyan-400/30 to-fuchsia-500/40 blur-md transition-transform group-hover:scale-110" />

        {/* Character SVG */}
        <svg
          viewBox="0 0 100 100"
          className="relative h-full w-full drop-shadow-[0_8px_16px_rgba(79,70,229,0.55)] transition-transform duration-300 group-hover:-translate-y-1.5"
        >
          <defs>
            <linearGradient id="lumiBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>

          {/* Floating Antenna */}
          <line x1="50" y1="18" x2="50" y2="8" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="7" r="4.5" fill="#f0abfc" />

          {/* Glowing Spirit Body */}
          <path
            d="M22 52 C22 30, 78 30, 78 52 C78 72, 68 84, 50 88 C32 84, 22 72, 22 52 Z"
            fill="url(#lumiBody)"
            stroke="#a5f3fc"
            strokeWidth="2"
          />

          {/* Visor Screen */}
          <rect x="29" y="40" width="42" height="22" rx="11" fill="#090d16" />

          {/* Interactive Eyes following cursor */}
          <circle
            cx={41 + eyeOffset.x}
            cy={51 + eyeOffset.y}
            r="4.2"
            fill="#38bdf8"
          />
          <circle
            cx={59 + eyeOffset.x}
            cy={51 + eyeOffset.y}
            r="4.2"
            fill="#38bdf8"
          />

          {/* Little Rosy Cheeks */}
          <ellipse cx="33" cy="64" rx="3.5" ry="2" fill="#f472b6" opacity="0.7" />
          <ellipse cx="67" cy="64" rx="3.5" ry="2" fill="#f472b6" opacity="0.7" />
        </svg>

        {muted && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white shadow">
            <Volume2 className="h-3 w-3" />
          </span>
        )}
      </button>
    </div>
  );
}
