# Warmaster Revolution — Kriegsspiel Campaign Engine

- **Live Sandbox:** https://psiarkiewicz.github.io/warmaster-kriegsspiel/
- **Authoritative Campaign Rules (Google Doc — Pawel & Willis):** [Warmaster Revolution — Kriegsspiel Campaign Rules (v1.1)](https://docs.google.com/document/d/150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo/edit) *(Drive ID: `150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo`)*

An interactive digital continuous-map **Kriegsspiel campaign engine** adapted to **Warmaster Revolution (WMR)**:

- **Predictable Terrain Corridors & Racial Traits (`20 km/day` Open Base):** **Road `0.5×`** (`40 km/day`), **Open `1.0×`**, **Rough & Mountain Pass `1.5×`**, **Forest & Marsh `3.0×`**, **Mountains Impassable** — with racial overrides (**Wood Elves / Beastmen** `1.0×` Forest & Road; **Dwarfs / Orcs** `1.5×` Mountains & `0.8×` Road; **Lizardmen / Undead** `1.5×` Marsh). Chain road routes with `Shift+Click`.
- **4 Daily Postures:** **March** (default, with screens & pickets), **Forced March** (`1.5×` speed, **no screens/pickets** — blind `2.5 km` LOS and vulnerable to **Ambush**), **Fortify / Hold**, and **Withdraw / Screen**.
- **Fixed Theater Force Pool (`5,000 pts`, `1,000 pt` min):** Point-based flexible columns with **Locked Generals** and **Locked Scout Units** (`Harpies`, `Marauder Horse`, `Pistoliers`, `Giant Eagles`, `Rangers`).
- **Diminishing-Returns Terrain-Clipped LOS (`max 50 km`):** Per cardinal sector (`+20 / +15 / +10 / +5 km`) or `360°` (`1/4` steps), ray-marched across Forest (`−50%` LOS) and Mountains (`−75%` LOS).
- **24-Hour Animated Ticks, `5 km` ZOC Pinning & `≤ 2:1` Asymmetric WMR Scenarios:** Faster forces overtake slower ones mid-day; entering `5 km` ZOC pins both sides (**Give Battle / Withdraw / Fortify**), generating Staggered March Waves and Converging Flank Reinforcements (`Turn 2–4`).

## Local Development

```bash
pnpm install
pnpm dev          # local Vite dev server
pnpm lint         # AGENTS.md size cap + ESLint
pnpm test:run     # Vitest unit tests
pnpm build        # tsc --noEmit && vite build
```
