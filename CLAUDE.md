# CLAUDE.md — AI Agent & Developer Context

This file provides architectural guidance for AI coding assistants (Claude Code, Cursor, Windsurf, Bolt.new, Lovable) when customizing **FinPulse AI**.

## Commands
- `npm run dev` — Start local development server
- `npm run build` — Type-check and build production bundle into `dist/`
- `npm run lint` — Run ESLint checks

## Design System Tokens
- **Primary Brand Color:** Indigo (`indigo-600`, `indigo-700`, `indigo-50`)
- **Surface & Borders:** Pure White (`bg-white`), Subtle Gray (`bg-slate-50`), Crisp Borders (`border-slate-200`)
- **Typography:** `Plus Jakarta Sans` for headings, `Inter` for UI & body text

## Component Rules
- All content, pricing tiers, metrics, and FAQ items live in `src/data/siteData.ts`. Edit that file first when rebranding.
- Every section component in `src/components/sections/` accepts optional props or reads cleanly from `siteData.ts` so blocks can be reused independently.
