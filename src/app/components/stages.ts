export type StagePlatform = { x: number; y: number; width: number };

export type Stage = {
  id: string;
  name: string;
  region: string;
  icon: string;
  bgFrom: string;
  bgVia: string;
  bgTo: string;
  groundFrom: string;
  groundTo: string;
  platforms: StagePlatform[];
  tagline: string;
};

const CLASSIC: StagePlatform[] = [
  { x: 200, y: 350, width: 200 },
  { x: 600, y: 350, width: 200 },
  { x: 400, y: 250, width: 250 },
];
const WIDE: StagePlatform[] = [
  { x: 130, y: 380, width: 280 },
  { x: 590, y: 380, width: 280 },
];
const TOWER: StagePlatform[] = [
  { x: 80, y: 420, width: 180 },
  { x: 410, y: 310, width: 180 },
  { x: 740, y: 200, width: 180 },
];
const SKY: StagePlatform[] = [
  { x: 170, y: 200, width: 150 },
  { x: 430, y: 140, width: 140 },
  { x: 690, y: 200, width: 150 },
  { x: 340, y: 320, width: 130 },
];
const ASYM: StagePlatform[] = [
  { x: 80, y: 390, width: 260 },
  { x: 460, y: 280, width: 200 },
  { x: 760, y: 390, width: 160 },
];
const BRIDGE: StagePlatform[] = [
  { x: 40, y: 375, width: 390 },
  { x: 570, y: 375, width: 390 },
];
const PYRAMID: StagePlatform[] = [
  { x: 250, y: 410, width: 500 },
  { x: 320, y: 310, width: 360 },
  { x: 390, y: 210, width: 220 },
];
const ISLAND: StagePlatform[] = [
  { x: 120, y: 360, width: 160 },
  { x: 420, y: 240, width: 160 },
  { x: 720, y: 360, width: 160 },
  { x: 380, y: 150, width: 240 },
];

export const stages: Stage[] = [
  // ── Kanto ──────────────────────────────────────────────────
  { id: 'pallet', name: 'Pallet Town', region: 'Kanto', icon: '🏘️', bgFrom: '#bfdbfe', bgVia: '#e0f2fe', bgTo: '#bbf7d0', groundFrom: '#16a34a', groundTo: '#15803d', platforms: CLASSIC, tagline: 'Where every journey begins' },
  { id: 'viridian', name: 'Viridian Forest', region: 'Kanto', icon: '🌲', bgFrom: '#14532d', bgVia: '#166534', bgTo: '#15803d', groundFrom: '#052e16', groundTo: '#14532d', platforms: WIDE, tagline: 'Ancient trees hide ancient power' },
  { id: 'mtmoon', name: 'Mt. Moon', region: 'Kanto', icon: '🌙', bgFrom: '#1e1b4b', bgVia: '#312e81', bgTo: '#3730a3', groundFrom: '#1e1b4b', groundTo: '#4338ca', platforms: TOWER, tagline: 'Moonstone craters and Clefairy dances' },
  { id: 'cerulean', name: 'Cerulean Bridge', region: 'Kanto', icon: '🌊', bgFrom: '#bae6fd', bgVia: '#93c5fd', bgTo: '#60a5fa', groundFrom: '#0369a1', groundTo: '#0284c7', platforms: BRIDGE, tagline: 'Nugget Bridge over calm waters' },
  { id: 'vermillion', name: 'Vermillion Dock', region: 'Kanto', icon: '⚓', bgFrom: '#fde68a', bgVia: '#fdba74', bgTo: '#fb923c', groundFrom: '#7c3aed', groundTo: '#6d28d9', platforms: WIDE, tagline: 'The S.S. Anne sails at dawn' },
  { id: 'lavender', name: 'Lavender Tower', region: 'Kanto', icon: '👻', bgFrom: '#1c1917', bgVia: '#292524', bgTo: '#44403c', groundFrom: '#451a03', groundTo: '#1c1917', platforms: PYRAMID, tagline: 'Haunted halls echo with lost souls' },
  { id: 'celadon', name: 'Celadon Rooftop', region: 'Kanto', icon: '🌿', bgFrom: '#d1fae5', bgVia: '#a7f3d0', bgTo: '#6ee7b7', groundFrom: '#065f46', groundTo: '#047857', platforms: SKY, tagline: 'High above the department store' },
  { id: 'fuchsia', name: 'Fuchsia Cliffs', region: 'Kanto', icon: '🦎', bgFrom: '#fdf2f8', bgVia: '#fce7f3', bgTo: '#fbcfe8', groundFrom: '#9d174d', groundTo: '#be185d', platforms: ASYM, tagline: 'Safari Zone winds blow here' },
  { id: 'cinnabar', name: 'Cinnabar Volcano', region: 'Kanto', icon: '🌋', bgFrom: '#450a0a', bgVia: '#7f1d1d', bgTo: '#991b1b', groundFrom: '#dc2626', groundTo: '#b91c1c', platforms: TOWER, tagline: 'Lava flows beneath the platform' },
  { id: 'indigo', name: 'Indigo Plateau', region: 'Kanto', icon: '🏆', bgFrom: '#1e1b4b', bgVia: '#4f46e5', bgTo: '#818cf8', groundFrom: '#312e81', groundTo: '#1e1b4b', platforms: CLASSIC, tagline: 'The peak of Kanto power' },

  // ── Johto ──────────────────────────────────────────────────
  { id: 'newbark', name: 'New Bark Town', region: 'Johto', icon: '🍂', bgFrom: '#fef3c7', bgVia: '#fde68a', bgTo: '#fcd34d', groundFrom: '#78350f', groundTo: '#92400e', platforms: WIDE, tagline: 'Winds of a new adventure' },
  { id: 'sprout', name: 'Sprout Tower', region: 'Johto', icon: '🌱', bgFrom: '#dcfce7', bgVia: '#bbf7d0', bgTo: '#86efac', groundFrom: '#14532d', groundTo: '#166534', platforms: PYRAMID, tagline: 'The swaying tower tests balance' },
  { id: 'ruins', name: 'Ruins of Alph', region: 'Johto', icon: '🗿', bgFrom: '#d6d3d1', bgVia: '#a8a29e', bgTo: '#78716c', groundFrom: '#44403c', groundTo: '#292524', platforms: ISLAND, tagline: 'Unown write the walls of history' },
  { id: 'goldenrod', name: 'Goldenrod Radio Tower', region: 'Johto', icon: '📡', bgFrom: '#ffe4e6', bgVia: '#fecdd3', bgTo: '#fda4af', groundFrom: '#9f1239', groundTo: '#881337', platforms: TOWER, tagline: 'Broadcasting from the golden city' },
  { id: 'ecruteak', name: 'Ecruteak Bell Tower', region: 'Johto', icon: '🔔', bgFrom: '#fef9c3', bgVia: '#fef08a', bgTo: '#fde047', groundFrom: '#713f12', groundTo: '#92400e', platforms: SKY, tagline: 'Ho-Oh once perched atop this peak' },
  { id: 'cianwood', name: 'Cianwood Shore', region: 'Johto', icon: '🏝️', bgFrom: '#cffafe', bgVia: '#a5f3fc', bgTo: '#67e8f9', groundFrom: '#0e7490', groundTo: '#0891b2', platforms: BRIDGE, tagline: 'Ocean spray on the western shore' },
  { id: 'mtmortar', name: 'Mt. Mortar', region: 'Johto', icon: '⛰️', bgFrom: '#e7e5e4', bgVia: '#d6d3d1', bgTo: '#a8a29e', groundFrom: '#57534e', groundTo: '#44403c', platforms: ASYM, tagline: 'Waterfalls cascade through stone' },
  { id: 'mahogany', name: 'Mahogany Ice Path', region: 'Johto', icon: '🧊', bgFrom: '#e0f2fe', bgVia: '#bae6fd', bgTo: '#e0f2fe', groundFrom: '#075985', groundTo: '#0c4a6e', platforms: CLASSIC, tagline: 'Slippery paths and hidden rooms' },
  { id: 'dragonden', name: "Dragon's Den", region: 'Johto', icon: '🐲', bgFrom: '#1e3a5f', bgVia: '#1e40af', bgTo: '#1d4ed8', groundFrom: '#1e3a5f', groundTo: '#1e40af', platforms: ISLAND, tagline: 'Ancient dragons guard this shrine' },
  { id: 'mtsilver', name: 'Mt. Silver Peak', region: 'Johto', icon: '❄️', bgFrom: '#f0f9ff', bgVia: '#e0f2fe', bgTo: '#bae6fd', groundFrom: '#94a3b8', groundTo: '#64748b', platforms: TOWER, tagline: 'Where legends meet in silence' },

  // ── Hoenn ──────────────────────────────────────────────────
  { id: 'littleroot', name: 'Littleroot Grove', region: 'Hoenn', icon: '🌺', bgFrom: '#fce7f3', bgVia: '#fbcfe8', bgTo: '#f9a8d4', groundFrom: '#166534', groundTo: '#14532d', platforms: WIDE, tagline: 'Tropical blooms and new beginnings' },
  { id: 'rustboro', name: 'Rustboro Cliffs', region: 'Hoenn', icon: '🪨', bgFrom: '#f5f5f4', bgVia: '#e7e5e4', bgTo: '#d6d3d1', groundFrom: '#78716c', groundTo: '#57534e', platforms: ASYM, tagline: 'Stone-carved city of industry' },
  { id: 'dewford', name: 'Dewford Cave', region: 'Hoenn', icon: '🦇', bgFrom: '#0f172a', bgVia: '#1e293b', bgTo: '#334155', groundFrom: '#0f172a', groundTo: '#1e293b', platforms: ISLAND, tagline: 'Granite in the deep dark' },
  { id: 'slateport', name: 'Slateport Beach', region: 'Hoenn', icon: '🏖️', bgFrom: '#fed7aa', bgVia: '#fdba74', bgTo: '#fb923c', groundFrom: '#d97706', groundTo: '#b45309', platforms: BRIDGE, tagline: 'Sun, surf, and battle' },
  { id: 'mtchimney', name: 'Mt. Chimney', region: 'Hoenn', icon: '🌋', bgFrom: '#4c0519', bgVia: '#881337', bgTo: '#be123c', groundFrom: '#dc2626', groundTo: '#991b1b', platforms: PYRAMID, tagline: "Team Magma's fiery ambitions" },
  { id: 'fortree', name: 'Fortree Treetops', region: 'Hoenn', icon: '🌳', bgFrom: '#d9f99d', bgVia: '#bef264', bgTo: '#a3e635', groundFrom: '#365314', groundTo: '#3f6212', platforms: SKY, tagline: 'Treetop homes sway in the breeze' },
  { id: 'mossdeep', name: 'Mossdeep Space Center', region: 'Hoenn', icon: '🚀', bgFrom: '#020617', bgVia: '#0f172a', bgTo: '#1e3a5f', groundFrom: '#1e3a5f', groundTo: '#1e40af', platforms: CLASSIC, tagline: 'Stars above, power below' },
  { id: 'evergrande', name: 'Ever Grande Waterfalls', region: 'Hoenn', icon: '💦', bgFrom: '#a5f3fc', bgVia: '#67e8f9', bgTo: '#22d3ee', groundFrom: '#155e75', groundTo: '#164e63', platforms: TOWER, tagline: 'Cascading power and beauty' },
  { id: 'skypillar', name: 'Sky Pillar', region: 'Hoenn', icon: '🌪️', bgFrom: '#c4b5fd', bgVia: '#a78bfa', bgTo: '#8b5cf6', groundFrom: '#4c1d95', groundTo: '#5b21b6', platforms: ISLAND, tagline: 'Rayquaza soars above all' },
  { id: 'battlefrontier', name: 'Battle Frontier', region: 'Hoenn', icon: '⚔️', bgFrom: '#fef9c3', bgVia: '#fef08a', bgTo: '#eab308', groundFrom: '#713f12', groundTo: '#92400e', platforms: WIDE, tagline: 'The ultimate trainer challenge' },

  // ── Sinnoh ──────────────────────────────────────────────────
  { id: 'twinleaf', name: 'Twinleaf Meadow', region: 'Sinnoh', icon: '🍃', bgFrom: '#f0fdf4', bgVia: '#dcfce7', bgTo: '#bbf7d0', groundFrom: '#15803d', groundTo: '#166534', platforms: CLASSIC, tagline: 'Twin leaves dance in the wind' },
  { id: 'oreburgh', name: 'Oreburgh Mine', region: 'Sinnoh', icon: '⛏️', bgFrom: '#292524', bgVia: '#1c1917', bgTo: '#0c0a09', groundFrom: '#292524', groundTo: '#1c1917', platforms: ASYM, tagline: 'Coal dust and ancient fossils' },
  { id: 'floaroma', name: 'Floaroma Fields', region: 'Sinnoh', icon: '🌸', bgFrom: '#fdf4ff', bgVia: '#fae8ff', bgTo: '#f5d0fe', groundFrom: '#701a75', groundTo: '#86198f', platforms: WIDE, tagline: 'A million petals in bloom' },
  { id: 'hearthome', name: 'Hearthome Contest Hall', region: 'Sinnoh', icon: '🎭', bgFrom: '#ffe4e6', bgVia: '#fecdd3', bgTo: '#fda4af', groundFrom: '#9f1239', groundTo: '#be123c', platforms: PYRAMID, tagline: 'Where beauty and battle collide' },
  { id: 'pastoria', name: 'Pastoria Wetlands', region: 'Sinnoh', icon: '🐊', bgFrom: '#d9f99d', bgVia: '#84cc16', bgTo: '#65a30d', groundFrom: '#365314', groundTo: '#3f6212', platforms: BRIDGE, tagline: 'Murky waters hide sharp teeth' },
  { id: 'mtcoronet', name: 'Mt. Coronet Summit', region: 'Sinnoh', icon: '🏔️', bgFrom: '#f8fafc', bgVia: '#f1f5f9', bgTo: '#e2e8f0', groundFrom: '#64748b', groundTo: '#475569', platforms: TOWER, tagline: 'Where Sinnoh touches the heavens' },
  { id: 'snowpoint', name: 'Snowpoint Temple', region: 'Sinnoh', icon: '❄️', bgFrom: '#eff6ff', bgVia: '#dbeafe', bgTo: '#bfdbfe', groundFrom: '#1e40af', groundTo: '#1d4ed8', platforms: SKY, tagline: 'Ancient ice seals Regigigas below' },
  { id: 'sunyshore', name: 'Sunyshore Solar Panels', region: 'Sinnoh', icon: '☀️', bgFrom: '#fef9c3', bgVia: '#fef08a', bgTo: '#fde047', groundFrom: '#92400e', groundTo: '#78350f', platforms: ISLAND, tagline: 'Solar energy powers this city' },
  { id: 'spearpillar', name: 'Spear Pillar', region: 'Sinnoh', icon: '🌌', bgFrom: '#020617', bgVia: '#1e1b4b', bgTo: '#312e81', groundFrom: '#312e81', groundTo: '#1e1b4b', platforms: CLASSIC, tagline: 'Dialga and Palkia clash in spacetime' },
  { id: 'sinnohleague', name: 'Sinnoh Pokemon League', region: 'Sinnoh', icon: '🏛️', bgFrom: '#374151', bgVia: '#4b5563', bgTo: '#6b7280', groundFrom: '#111827', groundTo: '#1f2937', platforms: WIDE, tagline: 'Four Elite and one Champion await' },

  // ── Unova ──────────────────────────────────────────────────
  { id: 'nuvema', name: 'Nuvema Shore', region: 'Unova', icon: '🌅', bgFrom: '#fde68a', bgVia: '#fcd34d', bgTo: '#fbbf24', groundFrom: '#92400e', groundTo: '#78350f', platforms: WIDE, tagline: 'A fresh start on a windswept coast' },
  { id: 'castelia', name: 'Castelia Skyline', region: 'Unova', icon: '🏙️', bgFrom: '#1e3a5f', bgVia: '#1e40af', bgTo: '#2563eb', groundFrom: '#1e293b', groundTo: '#0f172a', platforms: TOWER, tagline: 'Neon streets stretch to the horizon' },
  { id: 'nimbasa', name: 'Nimbasa Ferris Wheel', region: 'Unova', icon: '🎡', bgFrom: '#fdf4ff', bgVia: '#ede9fe', bgTo: '#ddd6fe', groundFrom: '#5b21b6', groundTo: '#6d28d9', platforms: SKY, tagline: 'Bright lights, bright battles' },
  { id: 'driftveil', name: 'Driftveil Bridge', region: 'Unova', icon: '🌉', bgFrom: '#fed7aa', bgVia: '#fb923c', bgTo: '#f97316', groundFrom: '#7c2d12', groundTo: '#9a3412', platforms: BRIDGE, tagline: 'Cold Storage and stronger rivals' },
  { id: 'chargestone', name: 'Chargestone Cave', region: 'Unova', icon: '⚡', bgFrom: '#fef9c3', bgVia: '#fde047', bgTo: '#facc15', groundFrom: '#1a1a00', groundTo: '#292900', platforms: ASYM, tagline: 'Magnets and electricity fill the air' },
  { id: 'mistralton', name: 'Mistralton Runway', region: 'Unova', icon: '✈️', bgFrom: '#e0f2fe', bgVia: '#bae6fd', bgTo: '#7dd3fc', groundFrom: '#075985', groundTo: '#0369a1', platforms: CLASSIC, tagline: 'Wind carries challengers skyward' },
  { id: 'giantchasm', name: 'Giant Chasm', region: 'Unova', icon: '🕳️', bgFrom: '#0c0a09', bgVia: '#1c1917', bgTo: '#292524', groundFrom: '#0c0a09', groundTo: '#1c1917', platforms: ISLAND, tagline: 'Kyurem stirs in icy darkness' },
  { id: 'opelucid', name: 'Opelucid Streets', region: 'Unova', icon: '🐉', bgFrom: '#4c1d95', bgVia: '#5b21b6', bgTo: '#6d28d9', groundFrom: '#2e1065', groundTo: '#3b0764', platforms: PYRAMID, tagline: 'Where dragon history breathes' },
  { id: 'victoryroad', name: 'Victory Road', region: 'Unova', icon: '🗡️', bgFrom: '#292524', bgVia: '#44403c', bgTo: '#57534e', groundFrom: '#1c1917', groundTo: '#292524', platforms: TOWER, tagline: 'Final trial before the throne' },
  { id: 'ncastle', name: "N's Castle", region: 'Unova', icon: '🏰', bgFrom: '#fef9c3', bgVia: '#fef08a', bgTo: '#fde047', groundFrom: '#713f12', groundTo: '#92400e', platforms: SKY, tagline: 'Truth and ideals collide at last' },
];
