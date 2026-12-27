<!-- Seeded from psiarkiewicz/my-agentic-dev GENERIC-AGENTS.md @ ed730b6. Keep <= 7 KB (node tools/lint-agents-md.mjs). -->

Guidance for coding agents working in `warmaster-kriegsspiel` (`CLAUDE.md` is a symlink to this file).

> **Hard Size Limit: Keep root `AGENTS.md` <= 7 KB (`pnpm lint:agents`).** Put detailed runbooks, changelogs, and known traps in `docs/agents/`.

## Project Context & Authoritative Sources

- **What this is:** A digital continuous-map **Kriegsspiel operational campaign engine** for **Warmaster Revolution (WMR)** — pure maneuver, Fog of War, and risk-taking (never a 4X empire builder).
- **Co-Designers & Editors:** Pawel & Willis.
- **Authoritative Campaign Rules (Google Doc — Source of Truth):**
  - [Warmaster Revolution — Kriegsspiel Campaign Rules](https://docs.google.com/document/d/150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo/edit) (Drive ID: `150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo`)
  - Always pull/check the live Google Doc before implementing rules changes (see `docs/campaign-rules.md`).
- **Live Site:** https://psiarkiewicz.github.io/warmaster-kriegsspiel/ (auto-deployed from `main` via `.github/workflows/deploy-pages.yml`).

## Reading Order & Reference Docs

- `GLOSSARY.md` — locked domain vocabulary and invariants (read first).
- `docs/campaign-rules.md` — Google Doc pointer, sync workflow, and v1.1 locked decisions summary.
- `docs/agents/testing-and-workflow.md` — Testing Gauntlet, ticket/branch workflow, Batch Mode, and upstream sync rules.
- `docs/agents/modern-web-and-ui.md` — Modern Web Guidance protocol, Stitch UI design workflow, and frontend standards.

## Essential Commands

- `pnpm dev` — Vite dev server for local human testing.
- `pnpm dev:agent` — Vite dev server on OS-assigned port (`--port 0`, safe for parallel agents).
- `pnpm test:run` — Vitest unit/integration suite (`tests/`).
- `pnpm build` — `tsc --noEmit && vite build` (outputs deployable `dist/`).
- `pnpm lint` — `node tools/lint-agents-md.mjs && eslint .` (includes 7 KB `AGENTS.md` cap).

## Non-Negotiable Frontend & Verification Gates

1. **Before any HTML, CSS, or client UI edit (`modern-web-guidance`):**
   - Run `npx -y modern-web-guidance@latest search "<2-5 word pattern>"` and retrieve matching guides **before** editing `*.css`, `*.html`, or UI source files (enforced by `.agents/hooks.json` `pre-ui-edit-mwg.mjs`).
2. **After any UI/CSS edit (never trust jsdom/happy-dom for layout):**
   - Verify in real headless Chromium across desktop (`1440×900`, `1024×768`) and mobile (`375×812`) for zero horizontal overflow (`scrollWidth <= clientWidth + 1`), sibling alignment (`<= 1.5px`), WCAG AA contrast (`>= 4.5:1`), `<= 1.0px` CLS, and zero console/CSP errors.
   - Invoke the clean-context **`ui-auditor`** subagent (`.agents/agents/ui-auditor.md`) to verify the diff and inspect rendered screenshots (`0 HIGH` required; enforced by `.agents/hooks/stop-ui-verify.mjs`).
3. **Before commit / push / PR:**
   - Run `pnpm lint`, `pnpm test:run`, and `pnpm build`. Report only commands actually run after the final edit.
   - Never commit directly to `main` for feature tickets once active development starts; use a feature branch or worktree and wait for review before merging.

## Core Domain & Engineering Invariants

- **Pure, deterministic core (`src/core/`):** Zero DOM/canvas imports and zero `Math.random()` inside rules logic; derive values on read rather than duplicating state.
- **No 4X / zero snowball:** Fixed theater force pool (e.g. `5,000 pts`); **`1,000 pts` minimum column size**; battle losses cause temporary disorganization/exhaustion (never dropping below `1,000 pts`), never permanent force deletion.
- **Locked Generals & Locked Scouts only:** Columns are flexible WMR point budgets except for their Named General and committed Locked Scout units (`SP`), which must be fielded and act as tabletop scouts.
- **Steep terrain corridors & racial traits:** `20 km/day` open base; Road `0.5×`, Rough/Pass `1.5×`, Forest/Marsh `3.0×`, Mountains Impassable — overridden by faction traits (Wood Elves/Beastmen `1.0×` Forest & Road; Dwarfs/Orcs `1.5×` Mountains & `0.8×` Road).
- **4 postures, 24h ticks & `5 km` ZOC:** `March` (default, screened), `Forced March` (`1.5×` speed, blind `2.5 km` LOS, ambushable), `Fortify / Hold`, `Withdraw / Screen`. Entering `5 km` ZOC immediately Pins both forces (**Give Battle**, **Withdraw**, or **Fortify**).
- **Playable asymmetric tabletop battles (`≤ 2:1` cap):** Staggered march waves, Refuse Battle with Scout Advantage, and Converging Columns arriving on true compass edges (Turns `2–4`).
- **UI invariants:** Zero `text-overflow: ellipsis` on domain labels, `scrollbar-gutter: stable` on scroll containers, CSS Grid `subgrid` for sibling cards, `@container` for narrow panes, Top-Layer `<dialog>` / `popover="manual"` for transient prompts (`0px` CLS), and strict CSP (`script-src 'self'`).

## Customizations & Skills

- **Auditors & Hooks:** `.agents/agents/ui-auditor.md`, `.agents/hooks.json` (`pre-ui-edit-mwg.mjs`, `stop-ui-verify.mjs`).
- **Skills:** `.agents/skills/` (`modern-web-guidance`, `tdd`, `diagnosing-bugs`, `codebase-design`, `domain-modeling`, `grilling`, `pr`, `taste-design`, `chaos-test`, `summarize-lessons`, `presso-lessons`).
- **Upstream (`psiarkiewicz/my-agentic-dev`):** Surface reusable generic rules as *Generic rule candidates* at hand-off rather than duplicating prose across repos.
