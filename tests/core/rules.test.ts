import { describe, expect, it } from 'vitest';
import {
  MIN_ARMY_PTS,
  ZOC_RADIUS_KM,
  allAroundLosKm,
  dailyMarchSpeedKm,
  effectiveLosForPosture,
  enforceTwoToOneCap,
  sectorLosKm,
  TERRAIN_LOS_COST,
} from '../../src/core/rules.ts';

describe('WMR Kriegsspiel v1.1 Locked Invariants', () => {
  it('enforces diminishing-returns directional scouting (20 / 35 / 45 / 50 km cap)', () => {
    expect(sectorLosKm(0)).toBe(2.5);
    expect(sectorLosKm(1)).toBe(20);
    expect(sectorLosKm(2)).toBe(35);
    expect(sectorLosKm(3)).toBe(45);
    expect(sectorLosKm(4)).toBe(50);
    expect(sectorLosKm(10)).toBe(50);
  });

  it('enforces 1/4-step diminishing all-around scouting (5..20..35..45..50 km)', () => {
    expect(allAroundLosKm(1)).toBe(5);
    expect(allAroundLosKm(4)).toBe(20);
    expect(allAroundLosKm(5)).toBe(23.75);
    expect(allAroundLosKm(8)).toBe(35);
    expect(allAroundLosKm(12)).toBe(45);
    expect(allAroundLosKm(16)).toBe(50);
    expect(allAroundLosKm(24)).toBe(50);
  });

  it('attenuates LOS by -50% in Forest (2x cost) and -75% in Mountains (4x cost)', () => {
    expect(TERRAIN_LOS_COST.O).toBe(1);
    expect(TERRAIN_LOS_COST.F).toBe(2);
    expect(TERRAIN_LOS_COST.M).toBe(4);
  });

  it('collapses Forced March LOS to blind local pickets (2.5 km)', () => {
    expect(effectiveLosForPosture('march', 3)).toBe(45);
    expect(effectiveLosForPosture('forced', 3)).toBe(2.5);
  });

  it('applies steep terrain corridors and racial movement overrides', () => {
    // Standard: Road 0.5x (40 km/day), Open 1x (20), Forest 3x (~6.67), Mountains impassable (0)
    expect(dailyMarchSpeedKm('march', 'standard', 'R')).toBe(40);
    expect(dailyMarchSpeedKm('forced', 'standard', 'R')).toBe(60);
    expect(dailyMarchSpeedKm('march', 'standard', 'O')).toBe(20);
    expect(dailyMarchSpeedKm('march', 'standard', 'F')).toBeCloseTo(20 / 3, 4);
    expect(dailyMarchSpeedKm('march', 'standard', 'M')).toBe(0);
    expect(dailyMarchSpeedKm('march', 'standard', 'P')).toBeCloseTo(20 / 1.5, 4);

    // Forest-Born (Wood Elves / Beastmen): Forest 1x (20 km/day), Road 1x (20 km/day)
    expect(dailyMarchSpeedKm('march', 'forest', 'F')).toBe(20);
    expect(dailyMarchSpeedKm('march', 'forest', 'R')).toBe(20);
    expect(dailyMarchSpeedKm('march', 'forest', 'M')).toBe(0);

    // Mountain-Born (Dwarfs / Orcs): Mountains 1.5x (13.33 km/day), Road 0.8x (25 km/day)
    expect(dailyMarchSpeedKm('march', 'mountain', 'M')).toBeCloseTo(20 / 1.5, 4);
    expect(dailyMarchSpeedKm('march', 'mountain', 'R')).toBe(25);
  });

  it('enforces 1,000 pt minimum floor, 5 km ZOC, and hard 2:1 tabletop cap', () => {
    expect(MIN_ARMY_PTS).toBe(1000);
    expect(ZOC_RADIUS_KM).toBe(5);

    expect(enforceTwoToOneCap(2000, 1000)).toEqual({ sideA: 2000, sideB: 1000, capped: false, ratio: 2 });
    expect(enforceTwoToOneCap(3000, 1000)).toEqual({ sideA: 2000, sideB: 1000, capped: true, ratio: 2 });
    expect(enforceTwoToOneCap(500, 2000)).toEqual({ sideA: 1000, sideB: 2000, capped: false, ratio: 2 });
  });
});
