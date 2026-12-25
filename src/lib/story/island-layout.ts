export type Placement = { x: number; y: number; z: number; rotationX: number; rotationY: number; rotationZ: number };
export type BlockTone = 'light' | 'lilac' | 'brand' | 'accent';

export type IslandBlock = {
  x: number;
  z: number;
  // Altitude de la face supérieure et profondeur de la colonne qui la porte
  top: number;
  depth: number;
  tone: BlockTone;
  // Rang de 0 à 1 dans la vague qui part du centre de l'île
  wave: number;
  // Position de départ en l'air ; null pour les blocs déjà posés
  scattered: Placement | null;
};

export type IslandOptions = { radius: number; hillHeight: number; scatterRatio: number; seed: number };

const HILL_CENTER_Z = -2;
// Terrasse plate à l'avant, où se pose le mot
const TERRACE_START_Z = 2;
const SUMMIT_RADIUS = 1.6;
const HEIGHT_STEP = 0.35;

// Générateur pseudo-aléatoire à graine (mulberry32) : l'île est identique à chaque visite et dans les tests
export function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export function getTerrainHeight(x: number, z: number, hillHeight: number): number {
  if (z >= TERRACE_START_Z) return 0;
  // Au sommet, un plateau accueille le livre
  const distance = Math.max(SUMMIT_RADIUS, Math.hypot(x, z - HILL_CENTER_Z)) - SUMMIT_RADIUS;
  const height = hillHeight * Math.exp(-(distance * distance) / 8);
  return Math.round(height / HEIGHT_STEP) * HEIGHT_STEP;
}

function pickTone(height: number, hillHeight: number, draw: number): BlockTone {
  if (draw > 0.955) return 'accent';
  if (height > hillHeight * 0.6) return draw > 0.5 ? 'brand' : 'lilac';
  if (height > 0) return draw > 0.45 ? 'lilac' : 'light';
  return draw > 0.82 ? 'lilac' : 'light';
}

export function createIslandBlocks({ radius, hillHeight, scatterRatio, seed }: IslandOptions): IslandBlock[] {
  const random = createRandom(seed);
  const blocks: IslandBlock[] = [];
  const extent = Math.ceil(radius);
  for (let x = -extent; x <= extent; x += 1) {
    for (let z = -extent; z <= extent; z += 1) {
      const distance = Math.hypot(x, z);
      // Bord irrégulier : une île, pas un disque
      if (distance > radius - random() * 0.9) continue;
      const top = getTerrainHeight(x, z, hillHeight);
      const centrality = 1 - distance / (radius + 0.5);
      // La terrasse reste posée : un bloc flottant y masquerait une lettre du mot
      const isScattered = z < TERRACE_START_Z && distance > radius * 0.45 && random() < scatterRatio;
      blocks.push({
        x,
        z,
        top,
        depth: 0.9 + centrality * radius * 0.6 + random() * 1.1,
        tone: pickTone(top, hillHeight, random()),
        wave: Math.min(1, distance / radius),
        scattered: isScattered
          ? {
              x: x * (1 + random() * 0.15),
              y: top + 1.2 + random() * 3.2,
              z: z * (1 + random() * 0.15),
              rotationX: (random() - 0.5) * Math.PI,
              rotationY: (random() - 0.5) * Math.PI,
              rotationZ: (random() - 0.5) * Math.PI
            }
          : null
      });
    }
  }
  return blocks;
}
