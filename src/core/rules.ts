export const MIN_ARMY_PTS = 1000;
export const ZOC_RADIUS_KM = 5.0;
export const BASE_OPEN_MARCH_KM = 20;
export const MAX_LOS_KM = 50;
export const MAX_TABLETOP_RATIO = 2.0;
export const LOCAL_PICKET_LOS_KM = 2.5;
export const TICKS_PER_DAY = 24;

export type TerrainCode = 'R' | 'P' | 'O' | 'H' | 'F' | 'S' | 'M' | 'W';
export type FactionTraitId = 'standard' | 'forest' | 'mountain' | 'marsh';
export type PostureId = 'march' | 'forced' | 'hold' | 'withdraw';

export interface FactionTrait {
  readonly label: string;
  readonly short: string;
  readonly costs: Readonly<Record<TerrainCode, number>>;
}

export const FACTION_TRAITS: Readonly<Record<FactionTraitId, FactionTrait>> = {
  standard: {
    label: 'Standard (Road 0.5× · Forest 3× · No Mtn)',
    short: 'Standard',
    costs: { R: 0.5, O: 1.0, H: 1.5, P: 1.5, F: 3.0, S: 3.0, M: Infinity, W: 3.0 },
  },
  forest: {
    label: 'Wood Elves / Beastmen (Forest 1× · Road 1×)',
    short: 'Forest-Born',
    costs: { R: 1.0, O: 1.0, H: 1.5, P: 1.5, F: 1.0, S: 3.0, M: Infinity, W: 3.0 },
  },
  mountain: {
    label: 'Dwarfs / Orcs (Mtn 1.5× · Road 0.8×)',
    short: 'Mountain-Born',
    costs: { R: 0.8, O: 1.0, H: 1.5, P: 1.5, F: 3.0, S: 3.0, M: 1.5, W: 3.0 },
  },
  marsh: {
    label: 'Lizardmen / Undead (Marsh 1.5× · Road 0.8×)',
    short: 'Marsh-Born',
    costs: { R: 0.8, O: 1.0, H: 1.5, P: 1.5, F: 2.0, S: 1.5, M: Infinity, W: 2.0 },
  },
};

export const TERRAIN_LOS_COST: Readonly<Record<TerrainCode, number>> = {
  R: 1.0,
  P: 4.0,
  O: 1.0,
  H: 1.0,
  F: 2.0,
  S: 1.0,
  M: 4.0,
  W: 1.0,
};

export const POSTURE_DAILY_KM: Readonly<Record<PostureId, number>> = {
  march: 20,
  forced: 30,
  hold: 0,
  withdraw: 20,
};

/**
 * Diminishing-returns open-ground LOS reach in km for a single cardinal sector (0..4 SP).
 * Tiers: +20, +15, +10, +5 km (hard cap 50 km).
 * For 360-degree all-around scouting with S total SP, pass `S / 4` (giving +5 / +3.75 / +2.5 / +1.25 km per SP).
 */
export function sectorLosKm(spInSector: number): number {
  if (spInSector <= 0) return LOCAL_PICKET_LOS_KM;
  const tiers = [20, 15, 10, 5] as const;
  let remaining = Math.min(4, spInSector);
  let km = 0;
  for (const tierKm of tiers) {
    if (remaining <= 0) break;
    const take = Math.min(1, remaining);
    km += take * tierKm;
    remaining -= take;
  }
  return km;
}

export function allAroundLosKm(totalSp: number): number {
  return sectorLosKm(totalSp / 4);
}

export function effectiveLosForPosture(posture: PostureId, spInSector: number): number {
  // Forced March drops screens & pickets -> blind (local pickets only)
  if (posture === 'forced') return LOCAL_PICKET_LOS_KM;
  return sectorLosKm(spInSector);
}

export function dailyMarchSpeedKm(
  posture: PostureId,
  trait: FactionTraitId,
  terrain: TerrainCode,
): number {
  const baseKm = POSTURE_DAILY_KM[posture];
  const cost = FACTION_TRAITS[trait].costs[terrain];
  if (!Number.isFinite(cost)) return 0;
  return baseKm / cost;
}

export function enforceTwoToOneCap(
  sideAPts: number,
  sideBPts: number,
): { readonly sideA: number; readonly sideB: number; readonly capped: boolean; readonly ratio: number } {
  const a = Math.max(MIN_ARMY_PTS, sideAPts);
  const b = Math.max(MIN_ARMY_PTS, sideBPts);
  const cappedA = a > b * MAX_TABLETOP_RATIO ? b * MAX_TABLETOP_RATIO : a;
  const cappedB = b > a * MAX_TABLETOP_RATIO ? a * MAX_TABLETOP_RATIO : b;
  const ratio = Math.max(cappedA, cappedB) / Math.min(cappedA, cappedB);
  return {
    sideA: cappedA,
    sideB: cappedB,
    capped: cappedA !== a || cappedB !== b,
    ratio,
  };
}
