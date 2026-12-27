# Glossary — Warmaster Revolution Kriegsspiel Campaign

Core domain terms and invariants shared across the rules doc and engine (`src/core/`):

- **Theater Force Pool:** Fixed total army budget per player/side (default `5,000 pts`). Never grows permanently (anti-4X / anti-snowball invariant).
- **Column:** An independent operational force on the continuous map with a point budget (`>= 1,000 pts` minimum), a **Locked General**, and **Locked Scout units**. All remaining points are flexible until a tabletop battle begins.
- **Locked General:** A named, persistent commander attached to a column.
- **Locked Scouts:** Specific WMR scouting units (e.g., Harpies `2 SP`, Marauder Horse / Pistoliers `2 SP`, Rangers `1 SP`) committed to a column. They generate campaign **Scout Points (`SP`)**, must be included in the tabletop army list, and act as tabletop scouts.
- **Scouting Curve (`50 km` Max):** Diminishing 4-tier open-ground sight reach derived from `2×` scout speed (`40 km/day` out-and-back): `+20 / +15 / +10 / +5 km` per cardinal sector (`N, S, E, W`), or `1/4` increments (`+5 / +3.75 / +2.5 / +1.25 km` per SP) when spread `360°`. Terrain ray-marching cuts LOS by `−50%` in Forest (`2×` sight cost) and `−75%` in Mountains (`4×` sight cost).
- **24-Tick Day:** Simultaneous continuous movement resolved across 24 hourly ticks (`00:00 → 24:00`) using local terrain march multipliers (`Road 0.5×`, `Open 1.0×`, `Rough/Pass 1.5×`, `Forest/Marsh 3.0×`, `Mountains Impassable`) and racial faction overrides.
- **Posture (4 Total):** `March` (default, screened), `Forced March` (`1.5×` speed, **no screens/pickets** → blind `2.5 km` LOS & ambushable), `Fortify / Hold` (`0 km`, `100%` Turn 1 deploy + rallies), `Withdraw / Screen` (explicitly breaks `5 km` ZOC).
- **Zone of Control (`5 km` ZOC) & Pinning:** Entering within `5 km` of an enemy column immediately **Pins** both forces and halts movement (unless actively Withdrawing away). Pinned commanders choose **Give Battle**, **Withdraw**, or **Fortify**.
- **Hard `2:1` Tabletop Cap:** No generated WMR tabletop battle ever exceeds a `2:1` point ratio (and no column fights below `1,000 pts`).
- **Converging Columns ("March to the Guns"):** Friendly columns within `18 km` of an active battle arrive as tabletop reinforcements on Turns `2–4` from their true map compass edge (`N / S / E / W`).
