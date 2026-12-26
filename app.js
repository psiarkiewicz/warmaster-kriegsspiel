// =========================================================================
// Warmaster Revolution — Kriegsspiel Continuous-Map Campaign Sandbox (v0.4)
// Zero external dependencies · Strict CSP compatible
// =========================================================================

const MAPS = {
  ostermark: {
    name: "Ostermark & Sylvania",
    imgSrc: "./assets/ostermark-sylvania.jpg",
    imgW: 1024,
    imgH: 717,
    gridW: 96,
    gridH: 67,
    rle: "9F4O10F49O4F3O4F13M23F49O11F13M23F50O9F14M23F51O7FO14M3O21F51O6FO14MFO22F52O5F15M24F53O4F15MO23F56O16M5F3O5F2O13F8O7F36O17M2O3F3O5F3O12F6O10F35O17MF2O11F3O11F5O14F31O18M2O6F2O5F4O29F20O5F4O19MO6F4O4F5O29F18O8FO20M6F6O4F5O29F14O12F20M7F5O4F9O19FO7F11O12F21MO7F4O4F8O20F2O8F10O11F21MO8F3O3F7O22FO9F11O10F21M8F4O2F7O32F13O5F3OF21M5O3F4O2F7O28F18O3F5O21MF4O3F3O4F5O28F27O21M6O30FO10F5O4F19O21M6O30FO9F5O6F18O21M6O40F5O12F13O20M6O24F3O13F4O17F9O20M6O23F5O12F3OFO16F9O20M6O24F6O14F2O15F9O20M5O14FO13F4O12F4O4F2O7F10O20M2O16F3O13F3O13F4O2F3O5F11O21M19F2O14F2O14F9O2F13O21M5F5O9F3O14F2O13F24O21M11O8F4O4F3O6F2O12F24O22M11O6F14O4F4O10F25O22M11O3F18O2F6O5F29O22M12OF60O23M73O23M72O24M72O24M3O2F3O4F59O25M2O11F57O26MO13F55O27M16F52O28M18F49O29MO18F48O29M20F47O29M20F47O29MO19F47O29MO19F47O29M2O19F46O29M5O20F4O2F36O29M5O21F2O3F23O4F9O29M31F23O10F3O29M32F22O11FO30M33F22O9FO31M18F2O13F23O7F2O31M18F2O12F26O4F2O32M18F3O10F28O2F3O32M13F2O4FO10F27O2F4O33M13F2O15F26O3F3O34M30F26O3F3O34M31F30O35M32F29O35MO23F2O7F28O35MO11F3O8F4O6F11O4F13O35M11F6O6F4O7F9O6F11O36M10F8O4F4O9F8O6F11O36M3O6F16O11F6O7F11O36M5O3F17O10FOF2O10F11O36M",
    presets: {
      standard: [
        { id: "b1", side: "blue", name: "1st Ostermark Corps", general: "Marshal von Kragsburg", pts: 2000, disorg: 0, exhausted: false, x: 0.33, y: 0.36, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.46, y: 0.48 } },
        { id: "b2", side: "blue", name: "Northern Reik Guard", general: "Gen. Aldrecht", pts: 2000, disorg: 0, exhausted: false, x: 0.62, y: 0.14, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 1, S: 2, W: 1 }, scouts: ["pistoliers", "pistoliers"], dest: { x: 0.60, y: 0.36 } },
        { id: "b3", side: "blue", name: "Gryphon Rangers", general: "Capt. Hertwig", pts: 1000, disorg: 0, exhausted: false, x: 0.25, y: 0.50, posture: "cautious", scoutMode: "dir", sectors: { N: 0, E: 1, S: 1, W: 0 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.39, y: 0.54 } },
        { id: "r1", side: "red", name: "Vanguard of Ruin", general: "Lord Malakor", pts: 2000, disorg: 0, exhausted: false, x: 0.56, y: 0.72, posture: "march", scoutMode: "dir", sectors: { N: 2, E: 1, S: 0, W: 1 }, scouts: ["harpies", "marauder_horse"], dest: { x: 0.52, y: 0.52 } },
        { id: "r2", side: "red", name: "Drakenhof Host", general: "Warlord Varek", pts: 2000, disorg: 0, exhausted: false, x: 0.36, y: 0.80, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["harpies"], dest: { x: 0.44, y: 0.60 } },
        { id: "r3", side: "red", name: "Shadow Raiders", general: "Krell's Outriders", pts: 1000, disorg: 0, exhausted: false, x: 0.66, y: 0.48, posture: "forced", scoutMode: "dir", sectors: { N: 1, E: 0, S: 0, W: 1 }, scouts: ["marauder_horse"], dest: { x: 0.51, y: 0.43 } }
      ],
      balanced: [
        { id: "b1", side: "blue", name: "Bechafen Column", general: "Marshal von Kragsburg", pts: 1500, disorg: 0, exhausted: false, x: 0.33, y: 0.36, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 2, S: 2, W: 0 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.45, y: 0.47 } },
        { id: "b2", side: "blue", name: "Talabec Army", general: "Gen. Aldrecht", pts: 2000, disorg: 0, exhausted: false, x: 0.56, y: 0.14, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.57, y: 0.34 } },
        { id: "b3", side: "blue", name: "West Flank Corps", general: "Capt. Hertwig", pts: 1500, disorg: 0, exhausted: false, x: 0.22, y: 0.52, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 2, S: 1, W: 0 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.36, y: 0.57 } },
        { id: "r1", side: "red", name: "Central Horde", general: "Lord Malakor", pts: 2000, disorg: 0, exhausted: false, x: 0.57, y: 0.72, posture: "march", scoutMode: "dir", sectors: { N: 2, E: 0, S: 0, W: 2 }, scouts: ["harpies", "marauder_horse"], dest: { x: 0.51, y: 0.51 } },
        { id: "r2", side: "red", name: "Sylvanian Wing", general: "Warlord Varek", pts: 1500, disorg: 0, exhausted: false, x: 0.36, y: 0.80, posture: "cautious", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["harpies"], dest: { x: 0.40, y: 0.62 } },
        { id: "r3", side: "red", name: "Mountain Flankers", general: "Krell's Outriders", pts: 1500, disorg: 0, exhausted: false, x: 0.68, y: 0.54, posture: "march", scoutMode: "dir", sectors: { N: 2, E: 0, S: 0, W: 2 }, scouts: ["harpies", "marauder_horse"], dest: { x: 0.59, y: 0.39 } }
      ],
      pursuit: [
        { id: "b1", side: "blue", name: "Retreating Screen", general: "Capt. Hertwig", pts: 1000, disorg: 0, exhausted: false, x: 0.50, y: 0.53, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 2, S: 1, W: 0 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.31, y: 0.44 } },
        { id: "b2", side: "blue", name: "Bechafen Relief", general: "Marshal von Kragsburg", pts: 2000, disorg: 0, exhausted: false, x: 0.35, y: 0.38, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.44, y: 0.47 } },
        { id: "b3", side: "blue", name: "Northern Reserve", general: "Gen. Aldrecht", pts: 2000, disorg: 0, exhausted: false, x: 0.59, y: 0.16, posture: "hold", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers"], dest: null },
        { id: "r1", side: "red", name: "Pursuing Horde", general: "Lord Malakor", pts: 2000, disorg: 0, exhausted: false, x: 0.57, y: 0.56, posture: "forced", scoutMode: "dir", sectors: { N: 1, E: 0, S: 0, W: 3 }, scouts: ["harpies", "marauder_horse"], dest: { x: 0.36, y: 0.46 } },
        { id: "r2", side: "red", name: "Essen Wing", general: "Warlord Varek", pts: 2000, disorg: 0, exhausted: false, x: 0.56, y: 0.68, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["marauder_horse"], dest: { x: 0.49, y: 0.54 } },
        { id: "r3", side: "red", name: "Shadow Flankers", general: "Krell's Outriders", pts: 1000, disorg: 0, exhausted: false, x: 0.65, y: 0.46, posture: "march", scoutMode: "dir", sectors: { N: 1, E: 0, S: 0, W: 1 }, scouts: ["harpies"], dest: { x: 0.51, y: 0.42 } }
      ],
      ambush: [
        { id: "b1", side: "blue", name: "Bechafen Main Army", general: "Marshal von Kragsburg", pts: 2000, disorg: 0, exhausted: false, x: 0.43, y: 0.48, posture: "forced", scoutMode: "dir", sectors: { N: 0, E: 1, S: 0, W: 0 }, scouts: ["rangers"], dest: { x: 0.57, y: 0.54 } },
        { id: "b2", side: "blue", name: "Relief Column", general: "Gen. Aldrecht", pts: 1500, disorg: 0, exhausted: false, x: 0.49, y: 0.37, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.52, y: 0.47 } },
        { id: "b3", side: "blue", name: "Gryphon Screen", general: "Capt. Hertwig", pts: 1500, disorg: 0, exhausted: false, x: 0.26, y: 0.55, posture: "hold", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers"], dest: null },
        { id: "r1", side: "red", name: "Ambush Vanguard", general: "Lord Malakor", pts: 1000, disorg: 0, exhausted: false, x: 0.52, y: 0.53, posture: "hold", scoutMode: "dir", sectors: { N: 1, E: 0, S: 0, W: 3 }, scouts: ["harpies", "marauder_horse"], dest: null },
        { id: "r2", side: "red", name: "Essen Strike Wing", general: "Warlord Varek", pts: 2000, disorg: 0, exhausted: false, x: 0.56, y: 0.62, posture: "march", scoutMode: "dir", sectors: { N: 2, E: 0, S: 0, W: 0 }, scouts: ["marauder_horse"], dest: { x: 0.53, y: 0.54 } },
        { id: "r3", side: "red", name: "Forest Prowlers", general: "Krell's Outriders", pts: 2000, disorg: 0, exhausted: false, x: 0.38, y: 0.74, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["harpies"], dest: { x: 0.42, y: 0.62 } }
      ]
    }
  },
  marienburg: {
    name: "Marienburg & Reikland",
    imgSrc: "./assets/marienburg-reikland.jpg",
    imgW: 1024,
    imgH: 899,
    gridW: 96,
    gridH: 84,
    rle: "22OF11W26OF3O22F9OF22O14W29O21F9OF22O9WF6W27O21F32O17W25O21F33O7WF3W2F3W26O20F34O4WFWF2WO6W26O19F36O8WFWFWF2W22OF2O14F3O3F37O5WFWF3WF2W21O17F4O4F38OF8WF2W21O3FO12F4O5F39O11W22OF3O10F2O9F39O2WF8W29O5F2O10F39O8WF3W35O9F40O9WF2W26O2F7O5F45OWO8W27O5F4O4F48O4WF3W23O10F3O4F49O3WF2W24O11FO5F50O5W24O18F13O2F34O6W22O19F11O5F34O2WF2W21O20F10O6F34O5W21O15F2O4F9O6F33O6W21O16F2O5F6O7F33O6W20O17F3O5F5O7F34O2WF2W19O7F2O10F3O5F4O7F34O2WF2W18O8F3O10F3O4F5O4F36O4W19O9FO12FO4F7O3F37OWOW18O28F6O4F57O29F4O8F54O42F34O2W16O43F52O45F51O45F55O35F4O2F56O33F63O32F4O2F52O10F4O23F4O5F49O10F10O17F4O5F50O8F14O15F5O5FM49O6F16O14F7O3F2M50O3F10OW7O14F7OFO6M40O2F5O3F7O3W7O15F5O3FO5M36O7F3O4F6OW10O16F3O4F41O14F18O23F21O2F17O15F11O2W6O21F22OF18O15F19O21F2O3M9OM26O15F4OW14O13F2O6FO6M7OM27O13F7OFW11O22FO6M6OM29O11F7O2W10O23F43O4F3O4F19O23F39O7F5O2F20O23F38O9F25O3FO9F3O8F38O12F21O4FO3F2O4F3O7F39O13F13OF5O8F4O3F2O9F37O21F5O4F2O10F2O4F2O9F19O4M14O22F3O23F2O9F19O7M3OM7O23FO24F2O9F22O5M2OM8O47F2O9F22O7M10O46F2O9F22O6M12O28FO16F2O10F20O9M14O23F3O4F2O9F2O9F20O15M10O6F2O5F3O6F9O8F3O8F21O17M9O4F4O4F3O5F10O8F4O7F22O17M9O3F4O12F9O8F7O6F25O13M10O2F4O13F7O9F8O5F26O13M16O13F6O8F8O6F25O16M14O13F7O7F8O6F23O19M14O12F7O7F8O6F22O21MO3M9O12F8O5F4O3F2O6F21O27M9O10F10O4F2O13F21O28M11O8F10O18F21O31M9O7F11O6F2O9F22O31M9O8F9O4F5O8F24O30M9O8F4O2F3O2F7O4F2OF28O26M10O7F4O3FO2F8O4F2OF29O27M9O5F5O5F9O7F29O29M18O3F10O7F28O30M17O4F11O6F25O32M18O5F11O5F25O32M19O3F13O3F30O5M8O16M81O21M75O22M24O3F47O22M23O6F33O2M10O22M22O8F27OM3O4M9O7MO14M12O5F5O2F3O4F",
    presets: {
      standard: [
        { id: "b1", side: "blue", name: "Altdorf Royal Guard", general: "Marshal Schwarzhelm", pts: 2000, disorg: 0, exhausted: false, x: 0.86, y: 0.75, posture: "march", scoutMode: "dir", sectors: { N: 1, E: 0, S: 0, W: 3 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.71, y: 0.71 } },
        { id: "b2", side: "blue", name: "Carroburg Greatswords", general: "Gen. Leitdorf", pts: 2000, disorg: 0, exhausted: false, x: 0.67, y: 0.69, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.53, y: 0.60 } },
        { id: "b3", side: "blue", name: "Helmgart Watch", general: "Capt. Helborg", pts: 1000, disorg: 0, exhausted: false, x: 0.59, y: 0.86, posture: "cautious", scoutMode: "dir", sectors: { N: 2, E: 0, S: 0, W: 1 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.52, y: 0.72 } },
        { id: "r1", side: "red", name: "Marienburg Expedition", general: "Lord van der Maacht", pts: 2000, disorg: 0, exhausted: false, x: 0.37, y: 0.37, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 2, S: 2, W: 0 }, scouts: ["harpies", "marauder_horse"], dest: { x: 0.48, y: 0.52 } },
        { id: "r2", side: "red", name: "Wasteland Freeblades", general: "Warlord Skar", pts: 2000, disorg: 0, exhausted: false, x: 0.25, y: 0.48, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["marauder_horse"], dest: { x: 0.40, y: 0.58 } },
        { id: "r3", side: "red", name: "Drakwald Raiders", general: "Krell's Outriders", pts: 1000, disorg: 0, exhausted: false, x: 0.56, y: 0.37, posture: "forced", scoutMode: "dir", sectors: { N: 0, E: 1, S: 2, W: 0 }, scouts: ["harpies", "rangers"], dest: { x: 0.64, y: 0.53 } }
      ],
      balanced: [
        { id: "b1", side: "blue", name: "Altdorf Royal Guard", general: "Marshal Schwarzhelm", pts: 2000, disorg: 0, exhausted: false, x: 0.86, y: 0.75, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.72, y: 0.68 } },
        { id: "b2", side: "blue", name: "Carroburg Greatswords", general: "Gen. Leitdorf", pts: 1500, disorg: 0, exhausted: false, x: 0.67, y: 0.69, posture: "march", scoutMode: "dir", sectors: { N: 2, E: 0, S: 0, W: 2 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.54, y: 0.61 } },
        { id: "b3", side: "blue", name: "Helmgart Watch", general: "Capt. Helborg", pts: 1500, disorg: 0, exhausted: false, x: 0.59, y: 0.86, posture: "march", scoutMode: "dir", sectors: { N: 2, E: 0, S: 0, W: 0 }, scouts: ["pistoliers"], dest: { x: 0.50, y: 0.71 } },
        { id: "r1", side: "red", name: "Marienburg Expedition", general: "Lord van der Maacht", pts: 2000, disorg: 0, exhausted: false, x: 0.37, y: 0.37, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 2, S: 2, W: 0 }, scouts: ["harpies", "marauder_horse"], dest: { x: 0.49, y: 0.51 } },
        { id: "r2", side: "red", name: "Wasteland Freeblades", general: "Warlord Skar", pts: 1500, disorg: 0, exhausted: false, x: 0.25, y: 0.48, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["marauder_horse"], dest: { x: 0.40, y: 0.58 } },
        { id: "r3", side: "red", name: "Drakwald Raiders", general: "Krell's Outriders", pts: 1500, disorg: 0, exhausted: false, x: 0.56, y: 0.37, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 1, S: 2, W: 0 }, scouts: ["harpies", "rangers"], dest: { x: 0.65, y: 0.53 } }
      ],
      pursuit: [
        { id: "b1", side: "blue", name: "Reikland Vanguard", general: "Capt. Helborg", pts: 1000, disorg: 0, exhausted: false, x: 0.44, y: 0.56, posture: "march", scoutMode: "dir", sectors: { N: 2, E: 0, S: 0, W: 1 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.64, y: 0.69 } },
        { id: "b2", side: "blue", name: "Carroburg Relief", general: "Gen. Leitdorf", pts: 2000, disorg: 0, exhausted: false, x: 0.68, y: 0.70, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers", "eagles"], dest: { x: 0.54, y: 0.62 } },
        { id: "b3", side: "blue", name: "Altdorf Reserve", general: "Marshal Schwarzhelm", pts: 2000, disorg: 0, exhausted: false, x: 0.86, y: 0.75, posture: "hold", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers"], dest: null },
        { id: "r1", side: "red", name: "Marienburg Pursuers", general: "Lord van der Maacht", pts: 2000, disorg: 0, exhausted: false, x: 0.38, y: 0.49, posture: "forced", scoutMode: "dir", sectors: { N: 0, E: 2, S: 2, W: 0 }, scouts: ["harpies", "marauder_horse"], dest: { x: 0.60, y: 0.66 } },
        { id: "r2", side: "red", name: "Wasteland Wing", general: "Warlord Skar", pts: 2000, disorg: 0, exhausted: false, x: 0.27, y: 0.50, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["marauder_horse"], dest: { x: 0.43, y: 0.58 } },
        { id: "r3", side: "red", name: "Moor Raiders", general: "Krell's Outriders", pts: 1000, disorg: 0, exhausted: false, x: 0.59, y: 0.46, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 0, S: 2, W: 0 }, scouts: ["harpies"], dest: { x: 0.56, y: 0.60 } }
      ],
      ambush: [
        { id: "b1", side: "blue", name: "Carroburg Column", general: "Marshal Schwarzhelm", pts: 2000, disorg: 0, exhausted: false, x: 0.56, y: 0.66, posture: "forced", scoutMode: "all", sectors: { N: 1, E: 0, S: 0, W: 0 }, scouts: ["rangers"], dest: { x: 0.43, y: 0.56 } },
        { id: "b2", side: "blue", name: "Altdorf Relief", general: "Gen. Leitdorf", pts: 1500, disorg: 0, exhausted: false, x: 0.66, y: 0.70, posture: "march", scoutMode: "dir", sectors: { N: 1, E: 0, S: 0, W: 2 }, scouts: ["pistoliers", "rangers"], dest: { x: 0.55, y: 0.64 } },
        { id: "b3", side: "blue", name: "Helmgart Screen", general: "Capt. Helborg", pts: 1500, disorg: 0, exhausted: false, x: 0.59, y: 0.85, posture: "hold", scoutMode: "all", sectors: { N: 1, E: 1, S: 1, W: 1 }, scouts: ["pistoliers"], dest: null },
        { id: "r1", side: "red", name: "Reik Crossing Ambush", general: "Lord van der Maacht", pts: 1000, disorg: 0, exhausted: false, x: 0.47, y: 0.59, posture: "hold", scoutMode: "dir", sectors: { N: 0, E: 2, S: 2, W: 0 }, scouts: ["harpies", "marauder_horse"], dest: null },
        { id: "r2", side: "red", name: "Marienburg Hammer", general: "Warlord Skar", pts: 2000, disorg: 0, exhausted: false, x: 0.42, y: 0.49, posture: "march", scoutMode: "dir", sectors: { N: 0, E: 0, S: 2, W: 0 }, scouts: ["marauder_horse"], dest: { x: 0.47, y: 0.58 } },
        { id: "r3", side: "red", name: "Midden Moor Raiders", general: "Krell's Outriders", pts: 2000, disorg: 0, exhausted: false, x: 0.61, y: 0.46, posture: "march", scoutMode: "all", sectors: { N: 1, E: 1, S: 0, W: 0 }, scouts: ["harpies"], dest: { x: 0.57, y: 0.56 } }
      ]
    }
  }
};

const MIN_ARMY_PTS = 1000;
const ZOC_RADIUS_KM = 5.0;

const SCOUT_CATALOG = {
  harpies:        { label: "Harpies", sp: 2, pts: 65, kind: "Flyer" },
  marauder_horse: { label: "Marauder Horse", sp: 2, pts: 90, kind: "Fast Cav" },
  pistoliers:     { label: "Pistoliers / Light Cav", sp: 2, pts: 95, kind: "Fast Cav" },
  eagles:         { label: "Giant Eagles / Flyers", sp: 2, pts: 70, kind: "Flyer" },
  rangers:        { label: "Rangers / Foot Scouts", sp: 1, pts: 70, kind: "Foot Scout" }
};

const POSTURES = {
  forced:   { label: "Forced March",     km: 30 },
  march:    { label: "March",            km: 20 },
  cautious: { label: "Cautious Advance", km: 15 },
  hold:     { label: "Fortify / Hold",   km: 0 },
  withdraw: { label: "Withdraw / Screen",km: 20 }
};

const TERRAIN_INFO = {
  O: { name: "Open Ground", marchCost: 1.0, losCost: 1.0, color: "rgba(217,185,118,0.18)" },
  F: { name: "Forest / Woods", marchCost: 2.0, losCost: 2.0, color: "rgba(34,197,94,0.34)" },
  M: { name: "Mountains", marchCost: 4.0, losCost: 4.0, color: "rgba(168,85,247,0.36)" },
  W: { name: "River / Sea", marchCost: 3.0, losCost: 1.0, color: "rgba(56,189,248,0.42)" }
};

const state = {
  mapId: "ostermark",
  mapWidthKm: 160,
  view: "umpire",
  day: 1,
  hour: 0,
  isPlaying: false,
  playTimer: null,
  tickMs: 110,
  selectedId: "b1",
  showGrid: true,
  showZoc: true,
  showLos: true,
  showTerrain: false,
  rulerMode: false,
  rulerStart: null,
  rulerEnd: null,
  columns: [],
  intel: { blue: {}, red: {} },
  logs: [],
  pendingPin: null,
  pendingEncounter: null,
  standoffPairs: new Set(),
  decodedGrids: {},
  images: {},
  imageReady: {}
};

// Safe DOM builder helper (avoids innerHTML sinks per security guidance)
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "className") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "dataset") {
      for (const [dk, dv] of Object.entries(v)) node.dataset[dk] = dv;
    } else if (k.startsWith("on") && typeof v === "function") {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else {
      node.setAttribute(k, v);
    }
  }
  for (const ch of children) {
    if (ch == null || ch === false) continue;
    node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
  }
  return node;
}

function decodeGrid(mapId) {
  if (state.decodedGrids[mapId]) return state.decodedGrids[mapId];
  const m = MAPS[mapId];
  const arr = [];
  const re = /(\d*)([OFMW])/g;
  let match;
  while ((match = re.exec(m.rle)) !== null) {
    const cnt = match[1] ? parseInt(match[1], 10) : 1;
    for (let i = 0; i < cnt; i++) arr.push(match[2]);
  }
  state.decodedGrids[mapId] = arr;
  return arr;
}

function terrainAt(nx, ny) {
  const m = MAPS[state.mapId];
  const grid = decodeGrid(state.mapId);
  const gx = Math.max(0, Math.min(m.gridW - 1, Math.floor(nx * m.gridW)));
  const gy = Math.max(0, Math.min(m.gridH - 1, Math.floor(ny * m.gridH)));
  return grid[gy * m.gridW + gx] || "O";
}

function mapHeightKm() {
  const m = MAPS[state.mapId];
  return state.mapWidthKm * (m.imgH / m.imgW);
}

function distKm(ax, ay, bx, by) {
  return Math.hypot((bx - ax) * state.mapWidthKm, (by - ay) * mapHeightKm());
}

function effectivePts(col) {
  return Math.max(MIN_ARMY_PTS, col.pts - col.disorg);
}

function pairKey(aId, bId) {
  return aId < bId ? `${aId}:${bId}` : `${bId}:${aId}`;
}

function sectorLosKm(spInSector) {
  if (spInSector <= 0) return 2.5;
  const tiers = [20, 15, 10, 5];
  let rem = Math.min(4, spInSector);
  let km = 0;
  for (const t of tiers) {
    if (rem <= 0) break;
    const take = Math.min(1, rem);
    km += take * t;
    rem -= take;
  }
  return km;
}

function columnTotalSP(col) {
  return col.scouts.reduce((acc, k) => acc + (SCOUT_CATALOG[k]?.sp || 0), 0);
}

function columnLockedScoutPts(col) {
  return col.scouts.reduce((acc, k) => acc + (SCOUT_CATALOG[k]?.pts || 0), 0);
}

function columnSectorSP(col) {
  const total = columnTotalSP(col);
  if (col.scoutMode === "all") {
    const each = total / 4;
    return { N: each, E: each, S: each, W: each };
  }
  const s = { ...col.sectors };
  const sum = s.N + s.E + s.S + s.W;
  if (sum > total && sum > 0) {
    const scale = total / sum;
    s.N = Math.floor(s.N * scale);
    s.E = Math.floor(s.E * scale);
    s.S = Math.floor(s.S * scale);
    s.W = Math.floor(s.W * scale);
  }
  return s;
}

function angleToSector(rad) {
  const deg = ((rad * 180) / Math.PI + 360) % 360;
  if (deg >= 225 && deg < 315) return "N";
  if (deg >= 315 || deg < 45) return "E";
  if (deg >= 45 && deg < 135) return "S";
  return "W";
}

function bearingName(dxKm, dyKm) {
  const sec = angleToSector(Math.atan2(dyKm, dxKm));
  return { N: "North", E: "East", S: "South", W: "West" }[sec];
}

function castRay(nx, ny, angleRad, openBudgetKm) {
  const wKm = state.mapWidthKm;
  const hKm = mapHeightKm();
  const stepKm = 0.6;
  const dxN = (Math.cos(angleRad) * stepKm) / wKm;
  const dyN = (Math.sin(angleRad) * stepKm) / hKm;
  let cx = nx, cy = ny, spent = 0, realKm = 0;
  while (spent < openBudgetKm) {
    const nextX = cx + dxN, nextY = cy + dyN;
    if (nextX < 0 || nextX > 1 || nextY < 0 || nextY > 1) break;
    const cost = TERRAIN_INFO[terrainAt(nextX, nextY)].losCost * stepKm;
    if (spent + cost > openBudgetKm) {
      const frac = (openBudgetKm - spent) / cost;
      cx += dxN * frac; cy += dyN * frac; realKm += stepKm * frac;
      break;
    }
    cx = nextX; cy = nextY; spent += cost; realKm += stepKm;
  }
  return { x: cx, y: cy, km: realKm };
}

function computeLosPolygon(col, numRays = 144) {
  const spMap = columnSectorSP(col);
  const pts = [];
  for (let i = 0; i < numRays; i++) {
    const ang = (i / numRays) * Math.PI * 2;
    pts.push(castRay(col.x, col.y, ang, sectorLosKm(spMap[angleToSector(ang)])));
  }
  return pts;
}

function checkDirectSight(obs, tx, ty) {
  const dxKm = (tx - obs.x) * state.mapWidthKm;
  const dyKm = (ty - obs.y) * mapHeightKm();
  const dist = Math.hypot(dxKm, dyKm);
  if (dist < 0.01) return { seen: true, ratio: 0, distKm: 0, budgetKm: 20 };
  const sec = angleToSector(Math.atan2(dyKm, dxKm));
  const budget = sectorLosKm(columnSectorSP(obs)[sec]);
  const steps = Math.max(1, Math.ceil(dist / 0.6));
  let spent = 0;
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    const t = terrainAt(obs.x + (tx - obs.x) * f, obs.y + (ty - obs.y) * f);
    spent += TERRAIN_INFO[t].losCost * (dist / steps);
    if (spent > budget) return { seen: false, ratio: spent / budget, distKm: dist, budgetKm: budget };
  }
  return { seen: true, ratio: spent / budget, distKm: dist, budgetKm: budget };
}

function traceMarchPath(ax, ay, bx, by, budgetKm) {
  const totalRealKm = distKm(ax, ay, bx, by);
  if (totalRealKm < 0.2 || budgetKm <= 0) {
    return { endX: ax, endY: ay, movedKm: 0, totalRealKm, totalCostKm: totalRealKm, reached: totalRealKm < 0.2 };
  }
  const steps = Math.max(1, Math.ceil(totalRealKm / 0.5));
  const dStep = totalRealKm / steps;
  let costSoFar = 0, totalCost = 0, endX = ax, endY = ay, movedKm = 0, clamped = false;
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    const sx = ax + (bx - ax) * f;
    const sy = ay + (by - ay) * f;
    const stepCost = TERRAIN_INFO[terrainAt(sx, sy)].marchCost * dStep;
    totalCost += stepCost;
    if (!clamped) {
      if (costSoFar + stepCost <= budgetKm) {
        costSoFar += stepCost; endX = sx; endY = sy; movedKm = f * totalRealKm;
      } else {
        const frac = Math.max(0, (budgetKm - costSoFar) / stepCost);
        const pf = (i - 1 + frac) / steps;
        endX = ax + (bx - ax) * pf; endY = ay + (by - ay) * pf; movedKm = pf * totalRealKm;
        clamped = true;
      }
    }
  }
  return { endX, endY, movedKm, totalRealKm, totalCostKm: totalCost, reached: !clamped };
}

function updateIntelligence() {
  for (const side of ["blue", "red"]) {
    const friends = state.columns.filter(c => c.side === side);
    const enemies = state.columns.filter(c => c.side !== side);
    for (const en of enemies) {
      let best = null;
      for (const fr of friends) {
        const res = checkDirectSight(fr, en.x, en.y);
        if (res.seen && (!best || res.ratio < best.ratio)) best = res;
      }
      if (best) {
        const level = best.ratio <= 0.5 ? "confirmed" : "outer";
        const eff = effectivePts(en);
        const estPts = level === "confirmed"
          ? `${eff} pts`
          : eff >= 1750 ? "Large (~1.5k–2.5k)" : eff >= 1250 ? "Medium (~1k–2k)" : "Small (~1k–1.5k)";
        const heading = en.dest ? bearingName((en.dest.x - en.x) * state.mapWidthKm, (en.dest.y - en.y) * mapHeightKm()) : "Stationary";
        state.intel[side][en.id] = {
          x: en.x, y: en.y, day: state.day, hour: state.hour, level, estPts, heading,
          live: true, posture: level === "confirmed" ? POSTURES[en.posture].label : "Unknown"
        };
      } else if (state.intel[side][en.id]) {
        state.intel[side][en.id].live = false;
      }
    }
  }
}

function addLog(text, tone = "normal") {
  const hh = `${String(state.hour).padStart(2, "0")}:00`;
  state.logs.unshift({ stamp: `D${state.day} ${hh}`, text, tone });
  if (state.logs.length > 50) state.logs.pop();
}

function stopAnimation() {
  state.isPlaying = false;
  if (state.playTimer) {
    clearInterval(state.playTimer);
    state.playTimer = null;
  }
  updatePlayButton();
}

function updatePlayButton() {
  const btn = document.getElementById("playDayBtn");
  if (state.isPlaying) btn.textContent = "⏸ Pause";
  else if (state.hour > 0 && state.hour < 24) btn.textContent = `▶ Resume (${24 - state.hour}h left)`;
  else btn.textContent = "▶ Play 24h Day";
}

function togglePlayDay() {
  if (state.pendingPin || state.pendingEncounter) {
    addLog("Resolve the active ZOC Pin / Encounter in the sidebar first.", "warn");
    renderAll();
    return;
  }
  if (state.isPlaying) { stopAnimation(); return; }
  if (state.hour >= 24) startNewDay();
  state.isPlaying = true;
  updatePlayButton();
  state.playTimer = setInterval(() => {
    if (!advanceOneHour()) stopAnimation();
  }, state.tickMs);
}

function startNewDay() {
  state.day += 1;
  state.hour = 0;
  state.standoffPairs.clear();
  refreshPinStates();
  addLog(`--- Dawn of Day ${state.day} ---`);
}

function refreshPinStates() {
  for (const c of state.columns) c.pinnedBy = null;
  const blues = state.columns.filter(c => c.side === "blue");
  const reds = state.columns.filter(c => c.side === "red");
  for (const b of blues) {
    for (const r of reds) {
      if (distKm(b.x, b.y, r.x, r.y) <= ZOC_RADIUS_KM) {
        b.pinnedBy = r.id;
        r.pinnedBy = b.id;
      }
    }
  }
}

function advanceOneHour() {
  if (state.pendingPin || state.pendingEncounter) return false;
  if (state.hour >= 24) startNewDay();

  const wKm = state.mapWidthKm;
  const hKm = mapHeightKm();
  const prevPos = {};
  for (const c of state.columns) prevPos[c.id] = { x: c.x, y: c.y };

  for (const col of state.columns) {
    const dailyKm = POSTURES[col.posture].km;
    if (!col.dest || dailyKm <= 0) continue;
    if (col.pinnedBy && col.posture !== "withdraw") continue;

    const curTerrain = terrainAt(col.x, col.y);
    const stepRealKm = (dailyKm / 24) / TERRAIN_INFO[curTerrain].marchCost;
    const dxKm = (col.dest.x - col.x) * wKm;
    const dyKm = (col.dest.y - col.y) * hKm;
    const remKm = Math.hypot(dxKm, dyKm);

    if (remKm <= stepRealKm) {
      col.x = col.dest.x;
      col.y = col.dest.y;
      col.dest = null;
    } else {
      col.x += ((dxKm / remKm) * stepRealKm) / wKm;
      col.y += ((dyKm / remKm) * stepRealKm) / hKm;
    }

    if (col.pinnedBy) {
      const other = state.columns.find(c => c.id === col.pinnedBy);
      if (other && distKm(col.x, col.y, other.x, other.y) > ZOC_RADIUS_KM + 0.3) {
        col.pinnedBy = null;
        other.pinnedBy = null;
      }
    }
  }

  state.hour += 1;
  updateIntelligence();

  const blues = state.columns.filter(c => c.side === "blue");
  const reds = state.columns.filter(c => c.side === "red");
  let triggeredPin = null;

  for (const b of blues) {
    for (const r of reds) {
      const pk = pairKey(b.id, r.id);
      if (state.standoffPairs.has(pk)) continue;
      const d = distKm(b.x, b.y, r.x, r.y);
      if (d <= ZOC_RADIUS_KM) {
        const prevD = distKm(prevPos[b.id].x, prevPos[b.id].y, prevPos[r.id].x, prevPos[r.id].y);
        const activelyBreaking = (b.posture === "withdraw" || r.posture === "withdraw") && d > prevD + 0.05;
        if (activelyBreaking) continue;

        b.pinnedBy = r.id;
        r.pinnedBy = b.id;
        const terrain = terrainAt((b.x + r.x) / 2, (b.y + r.y) / 2);
        const bSight = checkDirectSight(b, r.x, r.y);
        const rSight = checkDirectSight(r, b.x, b.y);
        triggeredPin = {
          blue: b, red: r, distKm: d, terrain, hour: state.hour,
          blueChoice: b.posture === "hold" ? "fortify" : b.posture === "withdraw" ? "withdraw" : "battle",
          redChoice: r.posture === "hold" ? "fortify" : r.posture === "withdraw" ? "withdraw" : "battle",
          scoutWinner: (bSight.budgetKm - rSight.budgetKm) > 3 ? "blue" : (rSight.budgetKm - bSight.budgetKm) > 3 ? "red" : "tied",
          bSightKm: bSight.budgetKm, rSightKm: rSight.budgetKm
        };
        break;
      }
    }
    if (triggeredPin) break;
  }

  if (triggeredPin) {
    state.pendingPin = triggeredPin;
    addLog(`5 km ZOC PIN! ${triggeredPin.blue.name} & ${triggeredPin.red.name} locked at ${triggeredPin.distKm.toFixed(1)} km in ${TERRAIN_INFO[triggeredPin.terrain].name}. Choose: Give Battle, Withdraw, or Fortify.`, "alert");
    renderAll();
    return false;
  }

  if (state.hour >= 24) {
    for (const col of state.columns) {
      if (col.posture === "hold" && !col.pinnedBy && (col.disorg > 0 || col.exhausted)) {
        const recovered = Math.min(col.disorg, 500);
        col.disorg -= recovered;
        col.exhausted = false;
        addLog(`${col.name} held & rested in supply (+${recovered} pts rallied, Exhaustion cleared).`, "good");
      }
    }
    addLog(`End of Day ${state.day} (24:00). Adjust orders or press Play 24h Day for Day ${state.day + 1}.`);
    renderAll();
    return false;
  }

  renderAll();
  return true;
}

function resolvePinDecision() {
  const pin = state.pendingPin;
  if (!pin) return;
  const { blue, red, blueChoice, redChoice } = pin;
  const wKm = state.mapWidthKm, hKm = mapHeightKm();
  const dx = (blue.x - red.x) * wKm, dy = (blue.y - red.y) * hKm;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;

  function pullBack(col, dirX, dirY, km) {
    col.x = Math.max(0.03, Math.min(0.97, col.x + (dirX * km) / wKm));
    col.y = Math.max(0.03, Math.min(0.97, col.y + (dirY * km) / hKm));
    col.dest = null;
    col.pinnedBy = null;
  }

  if (blueChoice === "fortify") { blue.posture = "hold"; blue.dest = null; }
  if (redChoice === "fortify") { red.posture = "hold"; red.dest = null; }
  if (blueChoice === "withdraw") blue.posture = "withdraw";
  if (redChoice === "withdraw") red.posture = "withdraw";

  if (blueChoice === "fortify" && redChoice === "fortify") {
    state.standoffPairs.add(pairKey(blue.id, red.id));
    addLog(`STANDOFF: ${blue.name} & ${red.name} both Fortify within 5 km ZOC — lines locked while other columns maneuver!`, "warn");
    state.pendingPin = null;
    renderAll();
    return;
  }

  if (blueChoice !== "battle" && redChoice !== "battle") {
    if (blueChoice === "withdraw") pullBack(blue, ux, uy, 12);
    if (redChoice === "withdraw") pullBack(red, -ux, -uy, 12);
    blue.pinnedBy = null;
    red.pinnedBy = null;
    addLog(`DISENGAGEMENT: Withdrawing force pulled back 12 km out of 5 km ZOC.`, "good");
    state.pendingPin = null;
    updateIntelligence();
    renderAll();
    return;
  }

  state.pendingPin = null;
  state.pendingEncounter = buildEncounterScenario({
    blue, red, terrain: pin.terrain, distKm: pin.distKm, hour: pin.hour, blueChoice, redChoice
  });
  addLog(`BATTLE JOINED (${state.pendingEncounter.scenario}) between ${blue.name} & ${red.name}!`, "alert");
  renderAll();
}

function buildEncounterScenario(clash) {
  const { blue: b, red: r, blueChoice, redChoice } = clash;
  const cx = (b.x + r.x) / 2, cy = (b.y + r.y) / 2;
  const bEff = effectivePts(b), rEff = effectivePts(r);
  const bSight = checkDirectSight(b, r.x, r.y);
  const rSight = checkDirectSight(r, b.x, b.y);
  const scoutWinner = (bSight.budgetKm - rSight.budgetKm) > 3 ? "blue" : (rSight.budgetKm - bSight.budgetKm) > 3 ? "red" : "tied";

  const blueCanRefuse = blueChoice === "withdraw" && scoutWinner === "blue";
  const redCanRefuse = redChoice === "withdraw" && scoutWinner === "red";

  const converging = [];
  for (const col of state.columns) {
    if (col.id === b.id || col.id === r.id) continue;
    const d = distKm(col.x, col.y, cx, cy);
    if (d <= 18) {
      converging.push({
        col, distKm: d, turn: d <= 6 ? 2 : d <= 12 ? 3 : 4,
        edge: bearingName((col.x - cx) * state.mapWidthKm, (col.y - cy) * mapHeightKm()),
        pts: effectivePts(col)
      });
    }
  }

  const maxRatio = Math.max(bEff, rEff) / Math.min(bEff, rEff);
  const cappedBluePts = bEff > rEff * 2 ? rEff * 2 : bEff;
  const cappedRedPts = rEff > bEff * 2 ? bEff * 2 : rEff;
  const ratio = Math.max(cappedBluePts, cappedRedPts) / Math.min(cappedBluePts, cappedRedPts);
  const ratioCapped = maxRatio > 2.001;

  let scenario = "Meeting Engagement";
  let missionSummary = "Both columns clash on the march. Fight for control of the central ground.";
  if (blueChoice === "withdraw" || redChoice === "withdraw") {
    const wCol = blueChoice === "withdraw" ? b : r;
    scenario = "Fighting Withdrawal (Pursuit)";
    missionSummary = `${wCol.name} is breaking out of ZOC! Starts mid-table and wins by exiting ≥50% of units off its rear edge; pursuer scores double VP for destroyed units.`;
  } else if (ratio >= 1.35) {
    const small = cappedBluePts < cappedRedPts ? b : r;
    if (small.posture === "hold") {
      scenario = "Fortified Rearguard Stand";
      missionSummary = `${small.name} (${Math.min(cappedBluePts, cappedRedPts)} pts) fortified when pinned. Hold the objective line for 5 turns to buy 1 campaign day.`;
    } else {
      scenario = "Rearguard / Delaying Action";
      missionSummary = `${small.name} (${Math.min(cappedBluePts, cappedRedPts)} pts) holds the route for 4–5 turns against staggered enemy march waves, then disengages cleanly.`;
    }
  } else if (b.posture === "hold" || r.posture === "hold") {
    const def = b.posture === "hold" ? b : r;
    scenario = "Prepared Assault";
    missionSummary = `${def.name} fortified and deploys 100% on Turn 1; attacking column arrives in staggered march waves.`;
  } else if (b.posture === "forced" || r.posture === "forced") {
    const caught = b.posture === "forced" ? b : r;
    scenario = "Ambush — Caught on the March!";
    missionSummary = `${caught.name} was Forced Marching when pinned and suffers +1 turn staggered deployment delay!`;
  }

  function buildWaves(col, tablePts) {
    if (col.posture === "hold") return [{ turn: 1, pts: tablePts, note: "100% Fortified + Locked Scouts" }];
    if (col.posture === "cautious") {
      const t1 = Math.min(tablePts, Math.max(1000, Math.round((tablePts * 0.75) / 50) * 50));
      const rem = tablePts - t1;
      return rem > 0
        ? [{ turn: 1, pts: t1, note: "Vanguard + Locked Scouts" }, { turn: 2, pts: rem, note: "Main Body from approach edge" }]
        : [{ turn: 1, pts: tablePts, note: "Full column deployed" }];
    }
    const delay = col.posture === "forced" ? 1 : 0;
    const t1 = Math.min(tablePts, Math.max(1000, Math.round((tablePts * 0.5) / 50) * 50));
    const rem = tablePts - t1;
    if (rem <= 0) return [{ turn: 1, pts: tablePts, note: "Full column + Locked Scouts" }];
    const t2 = Math.min(rem, 500);
    const t3 = rem - t2;
    const waves = [
      { turn: 1, pts: t1, note: "Vanguard + Locked Scouts" },
      { turn: 2 + delay, pts: t2, note: delay ? "Delayed Main Body (Forced March)" : "Main Body from approach edge" }
    ];
    if (t3 > 0) waves.push({ turn: 3 + delay, pts: t3, note: "Rear Guard from approach edge" });
    return waves;
  }

  return {
    clash, cx, cy, terrain: TERRAIN_INFO[clash.terrain].name,
    scenario, missionSummary,
    bluePts: cappedBluePts, redPts: cappedRedPts,
    rawBluePts: bEff, rawRedPts: rEff,
    ratio: ratio.toFixed(2), ratioCapped,
    scoutWinner, blueCanRefuse, redCanRefuse,
    blueWaves: buildWaves(b, cappedBluePts),
    redWaves: buildWaves(r, cappedRedPts),
    blueEdge: bearingName((b.x - cx) * state.mapWidthKm, (b.y - cy) * mapHeightKm()),
    redEdge: bearingName((r.x - cx) * state.mapWidthKm, (r.y - cy) * mapHeightKm()),
    converging
  };
}

function applyEncounterOutcome(outcome) {
  const enc = state.pendingEncounter;
  if (!enc) return;
  const { blue, red } = enc.clash;
  const wKm = state.mapWidthKm, hKm = mapHeightKm();
  const dx = (blue.x - red.x) * wKm, dy = (blue.y - red.y) * hKm;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;

  function applyLoss(col, pct) {
    const loss = Math.round((col.pts * pct) / 50) * 50;
    const maxDisorg = Math.max(0, col.pts - MIN_ARMY_PTS);
    if (maxDisorg === 0 && pct >= 0.25) {
      col.exhausted = true;
    } else {
      col.disorg = Math.min(maxDisorg, col.disorg + loss);
      if (col.disorg === maxDisorg && pct >= 0.35) col.exhausted = true;
    }
  }

  function pushBack(col, dirX, dirY, km) {
    col.x = Math.max(0.03, Math.min(0.97, col.x + (dirX * km) / wKm));
    col.y = Math.max(0.03, Math.min(0.97, col.y + (dirY * km) / hKm));
    col.dest = null;
  }

  blue.pinnedBy = null;
  red.pinnedBy = null;

  if (outcome === "refuse_blue") {
    pushBack(blue, ux, uy, 14);
    addLog(`${blue.name} used Scout Advantage to REFUSE BATTLE, pulling back 14 km.`, "good");
  } else if (outcome === "refuse_red") {
    pushBack(red, -ux, -uy, 14);
    addLog(`${red.name} used Scout Advantage to REFUSE BATTLE, pulling back 14 km.`, "good");
  } else if (outcome === "blue_major") {
    applyLoss(blue, 0.10); applyLoss(red, 0.40); pushBack(red, -ux, -uy, 18);
    addLog(`BLUE MAJOR VICTORY: ${blue.name} holds ground; ${red.name} retreats 18 km.`, "good");
  } else if (outcome === "blue_minor") {
    applyLoss(blue, 0.25); applyLoss(red, 0.35); pushBack(red, -ux, -uy, 12);
    addLog(`BLUE MINOR VICTORY: ${blue.name} takes ground; ${red.name} pulls back 12 km.`, "good");
  } else if (outcome === "draw") {
    applyLoss(blue, 0.25); applyLoss(red, 0.25); pushBack(blue, ux, uy, 7); pushBack(red, -ux, -uy, 7);
    addLog(`BLOODY DRAW: Both armies disengage 7 km outside ZOC.`, "warn");
  } else if (outcome === "red_minor") {
    applyLoss(red, 0.25); applyLoss(blue, 0.35); pushBack(blue, ux, uy, 12);
    addLog(`RED MINOR VICTORY: ${red.name} takes ground; ${blue.name} pulls back 12 km.`, "alert");
  } else if (outcome === "red_major") {
    applyLoss(red, 0.10); applyLoss(blue, 0.40); pushBack(blue, ux, uy, 18);
    addLog(`RED MAJOR VICTORY: ${red.name} breaks the line; ${blue.name} retreats 18 km.`, "alert");
  }

  state.pendingEncounter = null;
  updateIntelligence();
  renderAll();
}

// =========================================================================
// Canvas Rendering
// =========================================================================
const canvas = document.getElementById("mapCanvas");
const ctx = canvas.getContext("2d");

function loadMapImage(mapId) {
  if (state.images[mapId]) return;
  const img = new Image();
  img.onload = () => { state.imageReady[mapId] = true; renderCanvas(); };
  img.src = MAPS[mapId].imgSrc;
  state.images[mapId] = img;
}

function renderCanvas() {
  const m = MAPS[state.mapId];
  const containerW = canvas.parentElement.clientWidth || 800;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = containerW;
  const cssH = Math.round(cssW * (m.imgH / m.imgW));
  canvas.style.height = cssH + "px";
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  if (state.imageReady[state.mapId]) {
    ctx.drawImage(state.images[state.mapId], 0, 0, cssW, cssH);
  } else {
    ctx.fillStyle = "#2b2620";
    ctx.fillRect(0, 0, cssW, cssH);
  }

  if (state.showTerrain) {
    const grid = decodeGrid(state.mapId);
    const cw = cssW / m.gridW, ch = cssH / m.gridH;
    for (let gy = 0; gy < m.gridH; gy++) {
      for (let gx = 0; gx < m.gridW; gx++) {
        const t = grid[gy * m.gridW + gx];
        if (t === "O") continue;
        ctx.fillStyle = TERRAIN_INFO[t].color;
        ctx.fillRect(gx * cw, gy * ch, cw + 0.5, ch + 0.5);
      }
    }
  }

  if (state.showGrid) {
    const wKm = state.mapWidthKm, hKm = mapHeightKm();
    const pxPerKmX = cssW / wKm, pxPerKmY = cssH / hKm;
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.24)";
    ctx.lineWidth = 1;
    ctx.font = "600 10px ui-monospace, monospace";
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    let colIdx = 0;
    for (let km = 10; km < wKm; km += 10) {
      const x = km * pxPerKmX;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, cssH); ctx.stroke();
      ctx.fillText(String.fromCharCode(65 + (colIdx % 26)), x - 14, 12);
      colIdx++;
    }
    let rowIdx = 1;
    for (let km = 10; km < hKm; km += 10) {
      const y = km * pxPerKmY;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cssW, y); ctx.stroke();
      ctx.fillText(String(rowIdx), 4, y - 3);
      rowIdx++;
    }
    ctx.restore();
  }

  const visibleSide = state.view === "umpire" ? null : state.view;
  if (visibleSide) {
    const friends = state.columns.filter(c => c.side === visibleSide);
    const fogCanvas = document.createElement("canvas");
    fogCanvas.width = canvas.width;
    fogCanvas.height = canvas.height;
    const fctx = fogCanvas.getContext("2d");
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fctx.fillStyle = "rgba(10, 14, 22, 0.72)";
    fctx.fillRect(0, 0, cssW, cssH);
    fctx.globalCompositeOperation = "destination-out";
    fctx.fillStyle = "#000000";
    for (const col of friends) {
      const poly = computeLosPolygon(col, 144);
      if (poly.length) {
        fctx.beginPath();
        fctx.moveTo(poly[0].x * cssW, poly[0].y * cssH);
        for (let i = 1; i < poly.length; i++) fctx.lineTo(poly[i].x * cssW, poly[i].y * cssH);
        fctx.closePath();
        fctx.fill();
      }
    }
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(fogCanvas, 0, 0);
    ctx.restore();
  }

  if (state.showLos) {
    for (const col of state.columns) {
      if (visibleSide && col.side !== visibleSide) continue;
      const isSel = col.id === state.selectedId;
      const poly = computeLosPolygon(col, 144);
      if (!poly.length) continue;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(poly[0].x * cssW, poly[0].y * cssH);
      for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i].x * cssW, poly[i].y * cssH);
      ctx.closePath();
      ctx.fillStyle = col.side === "blue"
        ? (isSel ? "rgba(56, 152, 255, 0.16)" : "rgba(56, 152, 255, 0.05)")
        : (isSel ? "rgba(244, 78, 78, 0.16)" : "rgba(244, 78, 78, 0.05)");
      ctx.fill();
      ctx.lineWidth = isSel ? 2 : 1;
      ctx.setLineDash(isSel ? [] : [4, 4]);
      ctx.strokeStyle = col.side === "blue" ? "rgba(56, 152, 255, 0.88)" : "rgba(244, 78, 78, 0.88)";
      ctx.stroke();
      ctx.restore();
    }
  }

  if (state.showZoc) {
    const zocPxX = (ZOC_RADIUS_KM / state.mapWidthKm) * cssW;
    const zocPxY = (ZOC_RADIUS_KM / mapHeightKm()) * cssH;
    for (const col of state.columns) {
      if (visibleSide && col.side !== visibleSide) continue;
      const px = col.x * cssW, py = col.y * cssH;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(px, py, zocPxX, zocPxY, 0, 0, Math.PI * 2);
      ctx.fillStyle = col.pinnedBy
        ? "rgba(245, 158, 11, 0.24)"
        : (col.side === "blue" ? "rgba(59, 130, 246, 0.12)" : "rgba(239, 68, 68, 0.12)");
      ctx.fill();
      ctx.lineWidth = col.pinnedBy ? 2 : 1.3;
      ctx.setLineDash(col.pinnedBy ? [4, 3] : [3, 3]);
      ctx.strokeStyle = col.pinnedBy ? "#f59e0b" : (col.side === "blue" ? "rgba(147, 197, 253, 0.9)" : "rgba(252, 165, 165, 0.9)");
      ctx.stroke();
      ctx.restore();
    }
  }

  const remHoursFrac = Math.max(0, (24 - state.hour) / 24);
  for (const col of state.columns) {
    if (visibleSide && col.side !== visibleSide) continue;
    if (!col.dest || POSTURES[col.posture].km <= 0) continue;
    if (col.pinnedBy && col.posture !== "withdraw") continue;
    const remBudget = POSTURES[col.posture].km * (remHoursFrac || 1);
    const tr = traceMarchPath(col.x, col.y, col.dest.x, col.dest.y, remBudget);
    const color = col.side === "blue" ? "#60a5fa" : "#f87171";

    ctx.save();
    if (!tr.reached) {
      ctx.beginPath();
      ctx.moveTo(tr.endX * cssW, tr.endY * cssH);
      ctx.lineTo(col.dest.x * cssW, col.dest.y * cssH);
      ctx.strokeStyle = color; ctx.globalAlpha = 0.5; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(col.x * cssW, col.y * cssH);
    ctx.lineTo(tr.endX * cssW, tr.endY * cssH);
    ctx.strokeStyle = color; ctx.globalAlpha = 0.95; ctx.lineWidth = col.id === state.selectedId ? 3 : 2; ctx.setLineDash([]); ctx.stroke();

    const ax = tr.endX * cssW, ay = tr.endY * cssH;
    const ang = Math.atan2((tr.endY - col.y) * cssH, (tr.endX - col.x) * cssW);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax - Math.cos(ang - 0.45) * 9, ay - Math.sin(ang - 0.45) * 9);
    ctx.lineTo(ax - Math.cos(ang + 0.45) * 9, ay - Math.sin(ang + 0.45) * 9);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  if (visibleSide) {
    for (const [, info] of Object.entries(state.intel[visibleSide])) {
      const px = info.x * cssW, py = info.y * cssH;
      const baseColor = visibleSide === "red" ? "#3b82f6" : "#ef4444";
      ctx.save();
      ctx.globalAlpha = info.live ? 1.0 : 0.6;
      ctx.beginPath();
      ctx.arc(px, py, info.live ? 13 : 11, 0, Math.PI * 2);
      ctx.fillStyle = info.live && info.level === "confirmed" ? baseColor : "rgba(20,24,32,0.9)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.setLineDash(info.live ? [] : [3, 3]);
      ctx.strokeStyle = info.level === "outer" ? "#f59e0b" : baseColor;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(info.live && info.level === "confirmed" ? "!" : "?", px, py);
      const label = info.live
        ? (info.level === "confirmed" ? `${info.estPts} (${info.heading})` : `Dust: ${info.estPts}`)
        : `Ghost D${info.day} ${String(info.hour).padStart(2, "0")}h: ${info.estPts}`;
      drawMapTag(px, py + 21, label, info.live ? "rgba(15,23,42,0.88)" : "rgba(30,30,36,0.75)", "#f8fafc");
      ctx.restore();
    }
  }

  for (const col of state.columns) {
    if (visibleSide && col.side !== visibleSide) continue;
    const px = col.x * cssW, py = col.y * cssH;
    const isSel = col.id === state.selectedId;
    const eff = effectivePts(col);
    const bg = col.side === "blue" ? "#1d4ed8" : "#b91c1c";

    ctx.save();
    if (isSel) {
      ctx.beginPath(); ctx.arc(px, py, 20, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(250, 204, 21, 0.30)"; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2);
    ctx.fillStyle = bg; ctx.fill();
    ctx.lineWidth = isSel ? 3 : 2;
    ctx.strokeStyle = col.pinnedBy ? "#f59e0b" : (isSel ? "#facc15" : "#ffffff");
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 10px ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText((eff / 1000).toFixed(1) + "k", px, py);

    const sp = columnTotalSP(col);
    const tag = `${col.name.split(" ")[0]} · ${sp}SP${col.pinnedBy ? " · PINNED" : ""}${col.exhausted ? " [EXH]" : ""}`;
    drawMapTag(px, py + 22, tag, col.pinnedBy ? "rgba(180, 83, 9, 0.92)" : "rgba(15, 23, 42, 0.86)", "#f8fafc");
    ctx.restore();
  }

  const activeClash = state.pendingPin || state.pendingEncounter;
  if (activeClash) {
    const cx = state.pendingPin ? (state.pendingPin.blue.x + state.pendingPin.red.x) / 2 : state.pendingEncounter.cx;
    const cy = state.pendingPin ? (state.pendingPin.blue.y + state.pendingPin.red.y) / 2 : state.pendingEncounter.cy;
    const px = cx * cssW, py = cy * cssH;
    ctx.save();
    ctx.beginPath(); ctx.arc(px, py, 26, 0, Math.PI * 2);
    ctx.strokeStyle = state.pendingPin ? "#ef4444" : "#f59e0b";
    ctx.lineWidth = 3; ctx.setLineDash([6, 4]); ctx.stroke();
    drawMapTag(px, py - 28, state.pendingPin ? "⚠ PINNED (5 km ZOC)" : `⚔ ${state.pendingEncounter.scenario}`, state.pendingPin ? "#b91c1c" : "#b45309", "#ffffff");
    ctx.restore();
  }

  if (state.rulerMode && state.rulerStart && state.rulerEnd) {
    const sx = state.rulerStart.x * cssW, sy = state.rulerStart.y * cssH;
    const ex = state.rulerEnd.x * cssW, ey = state.rulerEnd.y * cssH;
    const dKm = distKm(state.rulerStart.x, state.rulerStart.y, state.rulerEnd.x, state.rulerEnd.y);
    const tr = traceMarchPath(state.rulerStart.x, state.rulerStart.y, state.rulerEnd.x, state.rulerEnd.y, 999);
    ctx.save();
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.stroke();
    drawMapTag((sx + ex) / 2, (sy + ey) / 2 - 14, `${dKm.toFixed(1)} km · ~${(tr.totalCostKm / 20).toFixed(1)}d march`, "rgba(15,23,42,0.92)", "#fde047");
    ctx.restore();
  }

  const barKm = 20;
  const barPx = (barKm / state.mapWidthKm) * cssW;
  const zocTickPx = (5 / state.mapWidthKm) * cssW;
  const barText = "20 km (1 open day · 5 km ZOC tick)";
  ctx.save();
  ctx.font = "600 11px ui-monospace, monospace";
  const boxW = Math.max(barPx, ctx.measureText(barText).width) + 22;
  ctx.fillStyle = "rgba(15, 23, 42, 0.86)";
  ctx.beginPath(); ctx.roundRect(12, cssH - 40, boxW, 30, 5); ctx.fill();
  ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(22, cssH - 18); ctx.lineTo(22 + barPx, cssH - 18);
  ctx.moveTo(22, cssH - 22); ctx.lineTo(22, cssH - 14);
  ctx.moveTo(22 + barPx, cssH - 22); ctx.lineTo(22 + barPx, cssH - 14);
  ctx.stroke();
  ctx.strokeStyle = "#f59e0b";
  ctx.beginPath(); ctx.moveTo(22 + zocTickPx, cssH - 22); ctx.lineTo(22 + zocTickPx, cssH - 14); ctx.stroke();
  ctx.fillStyle = "#f8fafc";
  ctx.fillText(barText, 22, cssH - 26);
  ctx.restore();
}

function drawMapTag(x, y, text, bg, fg) {
  ctx.save();
  ctx.font = "600 11px system-ui, sans-serif";
  const tw = ctx.measureText(text).width + 10;
  const th = 18;
  const rx = Math.max(4, Math.min((canvas.clientWidth || 800) - tw - 4, x - tw / 2));
  const ry = Math.max(4, y - th / 2);
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.roundRect(rx, ry, tw, th, 4); ctx.fill();
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, rx + tw / 2, ry + th / 2 + 0.5);
  ctx.restore();
}

// =========================================================================
// Sidebar DOM Rendering (safe element creation, zero innerHTML)
// =========================================================================
function renderAll() {
  document.getElementById("clockBadge").textContent = `Day ${state.day} · ${String(state.hour).padStart(2, "0")}:00`;
  document.getElementById("hourBar").style.inlineSize = `${(state.hour / 24) * 100}%`;
  document.getElementById("hourText").textContent = `${state.hour} / 24h`;
  document.getElementById("scaleReadout").textContent = `${state.mapWidthKm} km`;
  updatePlayButton();
  renderPinCard();
  renderEncounter();
  renderColumnList();
  renderInspector();
  renderLogs();
  renderCanvas();
}

function renderPinCard() {
  const card = document.getElementById("pinCard");
  const banner = document.getElementById("encounterBanner");
  const pin = state.pendingPin;
  card.replaceChildren();
  if (!pin) {
    card.classList.add("is-hidden");
    if (!state.pendingEncounter) banner.textContent = "";
    return;
  }
  card.classList.remove("is-hidden");
  banner.className = "status-banner tone-alert";
  banner.textContent = `⚠ 5 km ZOC Pin at ${String(pin.hour).padStart(2, "0")}:00 — Choose Actions`;

  const actions = [
    { k: "battle", label: "Give Battle" },
    { k: "withdraw", label: "Withdraw" },
    { k: "fortify", label: "Fortify" }
  ];

  function sideBox(sideKey, sideLabel, col, losKm, activeChoice) {
    return el("div", { className: "box-inset pin-stack" }, [
      el("div", { className: "row-between" }, [
        el("strong", { text: `${sideLabel}: ${col.name} (${effectivePts(col)} pts)` }),
        el("span", { className: "mono muted", text: `${losKm}km LOS` })
      ]),
      el("div", { className: "grid-3" }, actions.map(a =>
        el("button", {
          type: "button",
          className: `choice-btn${activeChoice === a.k ? " is-active" : ""}`,
          text: a.label,
          onClick: () => {
            if (sideKey === "blue") pin.blueChoice = a.k;
            else pin.redChoice = a.k;
            renderPinCard();
          }
        })
      ))
    ]);
  }

  card.appendChild(el("div", { className: "pin-stack" }, [
    el("div", { className: "insp-head" }, [
      el("div", {}, [
        el("span", { className: "tone-alert", text: "5 KM ZOC — ARMIES PINNED!" }),
        el("h3", { text: `${pin.blue.name} vs ${pin.red.name}` }),
        el("p", { text: `Locked at ${pin.distKm.toFixed(1)} km · ${TERRAIN_INFO[pin.terrain].name} · Hour ${String(pin.hour).padStart(2, "0")}:00` })
      ])
    ]),
    sideBox("blue", "Order", pin.blue, pin.bSightKm, pin.blueChoice),
    sideBox("red", "Chaos", pin.red, pin.rSightKm, pin.redChoice),
    el("div", { className: "muted" }, [
      "Scout Advantage: ",
      el("strong", { text: pin.scoutWinner === "tied" ? "Even" : pin.scoutWinner.toUpperCase() }),
      pin.scoutWinner !== "tied" ? " (may Refuse Battle if Withdrawing)" : ""
    ]),
    el("button", {
      type: "button",
      id: "confirmPinBtn",
      className: "btn btn-primary",
      text: "Resolve Pinned Contact →",
      onClick: resolvePinDecision
    })
  ]));
}

function renderEncounter() {
  const card = document.getElementById("encounterCard");
  const banner = document.getElementById("encounterBanner");
  const enc = state.pendingEncounter;
  card.replaceChildren();
  if (!enc) {
    card.classList.add("is-hidden");
    return;
  }
  card.classList.remove("is-hidden");
  banner.className = "status-banner tone-warn";
  banner.textContent = "⚔ Active WMR Battle — Record Tabletop Result";
  const { blue, red } = enc.clash;

  function forceBox(title, col, pts, rawPts, edge, waves) {
    return el("div", { className: "box-inset" }, [
      el("div", { className: "strong", text: `${title} (${pts} pts)${rawPts > pts ? " *" : ""}${col.exhausted ? " [−1 BP]" : ""}` }),
      el("div", { className: "muted", text: `Edge: ${edge} · ${col.general}` }),
      el("div", { className: "muted", text: `Locked Scouts: ${col.scouts.map(k => SCOUT_CATALOG[k].label).join(", ") || "None"}` }),
      el("ul", { className: "wave-list mono" }, waves.map(w =>
        el("li", { text: `T${w.turn}: ${w.pts} pts (${w.note})` })
      ))
    ]);
  }

  const infoChildren = [
    el("div", { text: `Terrain: ${enc.terrain} · Scout Edge: ${enc.scoutWinner === "tied" ? "Even (roll off)" : `${enc.scoutWinner.toUpperCase()} deploys 2nd / picks side`}` }),
    enc.ratioCapped ? el("div", { className: "tone-warn", text: "* Excess points held off-table in road tail (2:1 max cap enforced)." }) : null,
    enc.converging.length
      ? el("div", { className: "section-sep" }, [
          el("strong", { text: 'Converging Columns ("March to the Guns"):' }),
          ...enc.converging.map(cv =>
            el("div", { className: "mono", text: `• ${cv.col.name} (${cv.pts} pts) — Turn ${cv.turn} on ${cv.edge} edge (${cv.distKm.toFixed(1)} km)` })
          )
        ])
      : el("div", { className: "muted", text: "No other columns within 18 km reinforcement range." })
  ];

  const refuseRow = (enc.blueCanRefuse || enc.redCanRefuse)
    ? el("div", { className: "grid-2" }, [
        enc.blueCanRefuse ? el("button", { type: "button", className: "btn", text: "Order Refuses (−14km)", onClick: () => applyEncounterOutcome("refuse_blue") }) : null,
        enc.redCanRefuse ? el("button", { type: "button", className: "btn", text: "Chaos Refuses (−14km)", onClick: () => applyEncounterOutcome("refuse_red") }) : null
      ])
    : null;

  card.appendChild(el("div", { className: "enc-stack" }, [
    el("div", { className: "insp-head" }, [
      el("div", {}, [
        el("span", { className: "tone-warn", text: "GENERATED WMR TABLETOP SCENARIO" }),
        el("h3", { text: enc.scenario })
      ]),
      el("span", { className: "clock-pill mono", text: `${enc.ratio}:1` })
    ]),
    el("div", { className: "muted", text: enc.missionSummary }),
    el("div", { className: "grid-2" }, [
      forceBox("Order", blue, enc.bluePts, enc.rawBluePts, enc.blueEdge, enc.blueWaves),
      forceBox("Chaos", red, enc.redPts, enc.rawRedPts, enc.redEdge, enc.redWaves)
    ]),
    el("div", { className: "box-inset pin-stack" }, infoChildren),
    refuseRow,
    el("div", { className: "muted", text: "Record tabletop result (then resume day):" }),
    el("div", { className: "grid-5" }, [
      el("button", { type: "button", className: "btn btn-blue-maj", text: "B Maj", onClick: () => applyEncounterOutcome("blue_major") }),
      el("button", { type: "button", className: "btn btn-blue-min", text: "B Min", onClick: () => applyEncounterOutcome("blue_minor") }),
      el("button", { type: "button", className: "btn btn-draw", text: "Draw", onClick: () => applyEncounterOutcome("draw") }),
      el("button", { type: "button", className: "btn btn-red-min", text: "R Min", onClick: () => applyEncounterOutcome("red_minor") }),
      el("button", { type: "button", className: "btn btn-red-maj", text: "R Maj", onClick: () => applyEncounterOutcome("red_major") })
    ])
  ]));
}

function renderColumnList() {
  const list = document.getElementById("columnList");
  list.replaceChildren();
  const visibleSide = state.view === "umpire" ? null : state.view;
  const blueSum = state.columns.filter(c => c.side === "blue").reduce((a, c) => a + c.pts, 0);
  const redSum = state.columns.filter(c => c.side === "red").reduce((a, c) => a + c.pts, 0);
  document.getElementById("poolTotals").textContent =
    visibleSide === "blue" ? `Order: ${blueSum} pts`
    : visibleSide === "red" ? `Chaos: ${redSum} pts`
    : `Blue ${blueSum} · Red ${redSum}`;

  const shown = state.columns.filter(c => !visibleSide || c.side === visibleSide);
  if (!shown.some(c => c.id === state.selectedId) && shown.length) state.selectedId = shown[0].id;

  for (const col of shown) {
    const sel = col.id === state.selectedId;
    const eff = effectivePts(col);
    list.appendChild(el("button", {
      type: "button",
      className: `col-item${sel ? " is-selected" : ""}`,
      onClick: () => { state.selectedId = col.id; renderAll(); }
    }, [
      el("div", { className: "row-between" }, [
        el("span", { className: "col-name-wrap" }, [
          el("span", { className: `dot ${col.side === "blue" ? "dot-blue" : "dot-red"}` }),
          el("span", { text: col.name }),
          col.pinnedBy ? el("span", { className: "pin-pill mono", text: "PIN" }) : null
        ]),
        el("span", { className: "mono strong", text: `${eff}${col.disorg > 0 ? `/${col.pts}` : ""} pts` })
      ]),
      el("div", { className: "row-between muted" }, [
        el("span", { text: col.general }),
        el("span", { className: "mono", text: `${columnTotalSP(col)} SP · ${POSTURES[col.posture].label.split(" ")[0]}` })
      ])
    ]));
  }
}

function renderInspector() {
  const card = document.getElementById("inspectorCard");
  card.replaceChildren();
  const col = state.columns.find(c => c.id === state.selectedId);
  if (!col) return;

  const totalSP = columnTotalSP(col);
  const lockedPts = columnLockedScoutPts(col);
  const flexPts = Math.max(0, col.pts - lockedPts);
  const spMap = columnSectorSP(col);
  const usedDirSP = col.sectors.N + col.sectors.E + col.sectors.S + col.sectors.W;
  const curTerrain = TERRAIN_INFO[terrainAt(col.x, col.y)].name;

  let orderInfo = "No march destination — click map to plot route.";
  if (col.pinnedBy && col.posture !== "withdraw") {
    orderInfo = "PINNED in 5 km ZOC — must Give Battle, Fortify, or set Withdraw.";
  } else if (col.dest && POSTURES[col.posture].km > 0) {
    const tr = traceMarchPath(col.x, col.y, col.dest.x, col.dest.y, POSTURES[col.posture].km);
    orderInfo = `Marching ${tr.movedKm.toFixed(1)} km/day (${tr.totalRealKm.toFixed(1)} km total · ~${(tr.totalCostKm / POSTURES[col.posture].km).toFixed(1)}d)`;
  } else if (col.posture === "hold") {
    orderInfo = "Fortified / Holding (100% T1 deployment + rallies +500 pts at dusk).";
  }

  const ptsSelect = el("select", {
    className: "control mono",
    onChange: e => {
      col.pts = Math.max(MIN_ARMY_PTS, parseInt(e.target.value, 10));
      col.disorg = Math.min(col.disorg, Math.max(0, col.pts - MIN_ARMY_PTS));
      renderAll();
    }
  }, [1000, 1250, 1500, 1750, 2000, 2500, 3000].map(v => {
    const opt = el("option", { value: String(v), text: `${v} pts` });
    if (col.pts === v) opt.selected = true;
    return opt;
  }));

  const postureSelect = el("select", {
    className: "control",
    onChange: e => { col.posture = e.target.value; renderAll(); }
  }, Object.entries(POSTURES).map(([k, p]) => {
    const opt = el("option", { value: k, text: `${p.label} (${p.km}km)` });
    if (col.posture === k) opt.selected = true;
    return opt;
  }));

  const addScoutSel = el("select", { className: "control" },
    Object.entries(SCOUT_CATALOG).map(([k, u]) => el("option", { value: k, text: `${u.label} (+${u.sp} SP · ${u.pts} pts)` }))
  );

  const scoutingBody = col.scoutMode === "all"
    ? el("div", { className: "box-inset row-between mono" }, [
        el("span", { text: `All-Around Open LOS (${totalSP} SP):` }),
        el("strong", { text: `${sectorLosKm(totalSP / 4).toFixed(2)} km` })
      ])
    : el("div", { className: "pin-stack" }, [
        el("div", { className: "row-between muted" }, [
          el("span", { text: `Assign up to ${totalSP} SP (max 4/sector = 50 km):` }),
          el("span", { className: "mono", text: `${Math.min(usedDirSP, totalSP)}/${totalSP} SP` })
        ]),
        el("div", { className: "grid-2" }, ["N", "E", "S", "W"].map(dir => {
          const v = Math.round(spMap[dir]);
          const km = sectorLosKm(v);
          return el("div", { className: "box-inset row-between" }, [
            el("span", {}, [el("strong", { text: dir }), " ", el("span", { className: "mono muted", text: `${km === 2.5 ? "0*" : km}km` })]),
            el("span", { className: "field-inline" }, [
              el("button", { type: "button", className: "step-btn", text: "−", onClick: () => adjustSector(col, dir, -1) }),
              el("span", { className: "mono", text: String(v) }),
              el("button", { type: "button", className: "step-btn", text: "+", onClick: () => adjustSector(col, dir, 1) })
            ])
          ]);
        }))
      ]);

  card.appendChild(el("div", { className: "insp-head" }, [
    el("div", {}, [
      el("h3", { text: col.name }),
      el("p", { text: `General (Locked): ${col.general}` }),
      el("p", { text: `Terrain: ${curTerrain}${col.exhausted ? " · Exhausted (−1 BP)" : ""}` })
    ]),
    el("span", { className: `side-badge mono ${col.side === "blue" ? "side-blue" : "side-red"}`, text: col.side === "blue" ? "ORDER" : "CHAOS" })
  ]));

  card.appendChild(el("div", { className: "grid-2" }, [
    el("label", { className: "field-stack" }, [el("span", { className: "muted", text: "Column Size (≥1,000)" }), ptsSelect]),
    el("label", { className: "field-stack" }, [el("span", { className: "muted", text: "Daily Posture" }), postureSelect])
  ]));

  card.appendChild(el("div", { className: "box-inset row-between muted" }, [
    el("span", { text: orderInfo }),
    col.dest ? el("button", { type: "button", className: "link-btn", text: "Clear", onClick: () => { col.dest = null; renderAll(); } }) : null
  ]));

  card.appendChild(el("div", { className: "section-sep" }, [
    el("div", { className: "row-between" }, [
      el("strong", { text: `Locked Scouts (${totalSP} SP)` }),
      el("span", { className: "mono muted", text: `${lockedPts} locked · ${flexPts} flex pts` })
    ]),
    el("div", { className: "scout-chips" }, col.scouts.length
      ? col.scouts.map((k, idx) => el("button", {
          type: "button",
          className: "scout-chip",
          title: "Click to remove locked scout unit",
          text: `${SCOUT_CATALOG[k].label} (${SCOUT_CATALOG[k].sp} SP) ×`,
          onClick: () => { col.scouts.splice(idx, 1); clampSectors(col); updateIntelligence(); renderAll(); }
        }))
      : [el("span", { className: "muted", text: "No locked scouts (0 SP — local pickets only)" })]
    ),
    el("div", { className: "add-scout-row" }, [
      addScoutSel,
      el("button", {
        type: "button",
        className: "btn",
        text: "+ Lock",
        onClick: () => { col.scouts.push(addScoutSel.value); updateIntelligence(); renderAll(); }
      })
    ])
  ]));

  card.appendChild(el("div", { className: "section-sep" }, [
    el("div", { className: "row-between" }, [
      el("strong", { text: "Scouting Pattern" }),
      el("div", { className: "segmented" }, [
        el("button", { type: "button", className: `view-btn${col.scoutMode === "all" ? " is-active" : ""}`, text: "360° All", onClick: () => { col.scoutMode = "all"; updateIntelligence(); renderAll(); } }),
        el("button", { type: "button", className: `view-btn${col.scoutMode === "dir" ? " is-active" : ""}`, text: "N/S/E/W", onClick: () => { col.scoutMode = "dir"; clampSectors(col); updateIntelligence(); renderAll(); } })
      ])
    ]),
    scoutingBody
  ]));
}

function adjustSector(col, dir, delta) {
  const total = columnTotalSP(col);
  const curSum = col.sectors.N + col.sectors.E + col.sectors.S + col.sectors.W;
  const next = col.sectors[dir] + delta;
  if (next < 0 || next > 4 || (delta > 0 && curSum >= total)) return;
  col.sectors[dir] = next;
  updateIntelligence();
  renderAll();
}

function clampSectors(col) {
  const total = columnTotalSP(col);
  const dirs = ["N", "E", "S", "W"];
  let sum = dirs.reduce((a, d) => a + col.sectors[d], 0);
  while (sum > total) {
    const maxD = dirs.reduce((a, b) => col.sectors[b] > col.sectors[a] ? b : a, "N");
    if (col.sectors[maxD] === 0) break;
    col.sectors[maxD]--;
    sum--;
  }
}

function renderLogs() {
  const box = document.getElementById("dispatchLog");
  box.replaceChildren();
  for (const l of state.logs) {
    const toneClass = l.tone === "alert" ? "tone-alert" : l.tone === "warn" ? "tone-warn" : l.tone === "good" ? "tone-good" : "muted";
    box.appendChild(el("div", { className: toneClass }, [
      el("span", { className: "mono strong", text: `[${l.stamp}] ` }),
      l.text
    ]));
  }
}

// =========================================================================
// Pointer Events & Boot
// =========================================================================
function getNormPos(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width)),
    y: Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height))
  };
}

canvas.addEventListener("pointerdown", ev => {
  const pos = getNormPos(ev);
  if (state.rulerMode) { state.rulerStart = pos; state.rulerEnd = pos; renderCanvas(); return; }
  const visibleSide = state.view === "umpire" ? null : state.view;
  let hit = null, bestDist = 999;
  for (const col of state.columns) {
    if (visibleSide && col.side !== visibleSide) continue;
    const d = Math.hypot((col.x - pos.x) * canvas.clientWidth, (col.y - pos.y) * canvas.clientHeight);
    if (d < 20 && d < bestDist) { hit = col; bestDist = d; }
  }
  if (hit) { state.selectedId = hit.id; renderAll(); return; }

  const sel = state.columns.find(c => c.id === state.selectedId);
  if (sel && (!visibleSide || sel.side === visibleSide)) {
    if (sel.pinnedBy && sel.posture !== "withdraw") {
      addLog(`${sel.name} is PINNED in 5 km ZOC — set Posture to Withdraw or resolve contact.`, "warn");
      renderLogs();
      return;
    }
    if (sel.posture === "hold") sel.posture = "march";
    sel.dest = { x: pos.x, y: pos.y };
    renderAll();
  }
});

canvas.addEventListener("pointermove", ev => {
  const pos = getNormPos(ev);
  const t = TERRAIN_INFO[terrainAt(pos.x, pos.y)];
  const sel = state.columns.find(c => c.id === state.selectedId);
  const extra = sel ? ` · ${distKm(sel.x, sel.y, pos.x, pos.y).toFixed(1)} km from ${sel.name.split(" ")[0]}` : "";
  document.getElementById("hoverTelemetry").textContent =
    `${t.name} (March ${t.marchCost}× · LOS ${t.losCost === 1 ? "100%" : t.losCost === 2 ? "−50%" : "−75%"})${extra}`;
  if (state.rulerMode && state.rulerStart && ev.buttons === 1) {
    state.rulerEnd = pos; renderCanvas();
  }
});

function loadPreset(presetName = "standard") {
  stopAnimation();
  const m = MAPS[state.mapId];
  const tpl = m.presets[presetName] || m.presets.standard;
  state.columns = tpl.map(c => ({
    ...c, pinnedBy: null, sectors: { ...c.sectors }, scouts: [...c.scouts], dest: c.dest ? { ...c.dest } : null
  }));
  state.day = 1;
  state.hour = 0;
  state.pendingPin = null;
  state.pendingEncounter = null;
  state.standoffPairs.clear();
  state.intel = { blue: {}, red: {} };
  state.logs = [];
  state.selectedId = state.columns[0].id;
  loadMapImage(state.mapId);
  updateIntelligence();
  addLog(`Loaded ${m.name} (${presetName} · ${state.mapWidthKm} km wide). Press "▶ Play 24h Day" to watch hourly ticks & 5 km ZOC pinning.`);
  renderAll();
}

document.getElementById("mapSelect").addEventListener("change", e => { state.mapId = e.target.value; loadPreset("standard"); });
document.getElementById("scaleSlider").addEventListener("input", e => { state.mapWidthKm = parseInt(e.target.value, 10); updateIntelligence(); renderAll(); });
document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    document.querySelectorAll(".view-btn").forEach(b => b.classList.toggle("is-active", b === btn));
    renderAll();
  });
});
document.getElementById("toggleGrid").addEventListener("change", e => { state.showGrid = e.target.checked; renderCanvas(); });
document.getElementById("toggleZoc").addEventListener("change", e => { state.showZoc = e.target.checked; renderCanvas(); });
document.getElementById("toggleAllLos").addEventListener("change", e => { state.showLos = e.target.checked; renderCanvas(); });
document.getElementById("toggleTerrain").addEventListener("change", e => { state.showTerrain = e.target.checked; renderCanvas(); });
document.getElementById("toggleRuler").addEventListener("change", e => {
  state.rulerMode = e.target.checked;
  if (!state.rulerMode) { state.rulerStart = null; state.rulerEnd = null; }
  renderCanvas();
});
document.getElementById("speedSelect").addEventListener("change", e => {
  state.tickMs = parseInt(e.target.value, 10);
  if (state.isPlaying) { stopAnimation(); togglePlayDay(); }
});
document.querySelectorAll(".preset-btn").forEach(btn => {
  btn.addEventListener("click", () => loadPreset(btn.dataset.preset));
});
document.getElementById("playDayBtn").addEventListener("click", togglePlayDay);
document.getElementById("stepHourBtn").addEventListener("click", () => { stopAnimation(); advanceOneHour(); });
document.getElementById("resetBtn").addEventListener("click", () => loadPreset("standard"));

const rulesDialog = document.getElementById("rulesDialog");
document.getElementById("rulesBtn").addEventListener("click", () => rulesDialog.showModal());
document.getElementById("closeRulesBtn").addEventListener("click", () => rulesDialog.close());
rulesDialog.addEventListener("click", e => { if (e.target === rulesDialog) rulesDialog.close(); });

document.getElementById("themeBtn").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  renderCanvas();
});

window.addEventListener("resize", renderCanvas);

loadMapImage("ostermark");
loadMapImage("marienburg");
loadPreset("pursuit");
