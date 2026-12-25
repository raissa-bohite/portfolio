import type { CanvasTexture } from 'three';
import { CODE_GLYPHS } from '@/lib/story/glyphs';
import { createRandom, type Placement } from '@/lib/story/island-layout';
import { createShieldCells, SHIELD_COLUMNS, SHIELD_ROWS } from '@/lib/story/shield-layout';
import { getStaggeredProgress, smoothstep } from '@/lib/story/story-timeline';
import { GlyphBlocks } from './glyph-blocks';
import { mixPlacements } from './placement';

const CELL_SIZE = 0.86;
const SPACING = 0.9;

// Bouclier formé par des fragments de code qui se rassemblent
export class Shield {
  readonly blocks: GlyphBlocks;
  private readonly flights: { scattered: Placement; settled: Placement; rank: number }[];

  constructor(atlas: CanvasTexture, hasShadows: boolean, baseHeight: number, z: number) {
    const random = createRandom(31);
    const cells = createShieldCells();
    this.blocks = new GlyphBlocks({ count: cells.length, size: CELL_SIZE, face: 'front', atlas, hasShadows });
    this.flights = cells.map(({ column, row, isCheckMark }, index) => {
      this.blocks.setGlyph(index, CODE_GLYPHS.charAt(Math.floor(random() * CODE_GLYPHS.length)));
      this.blocks.setColors(index, isCheckMark ? '#f58540' : '#6d3fd6', isCheckMark ? '#1e0f45' : '#d8ccff');
      const x = (column - (SHIELD_COLUMNS - 1) / 2) * SPACING;
      const y = baseHeight + (SHIELD_ROWS - 1 - row) * SPACING + CELL_SIZE / 2;
      const angle = random() * Math.PI * 2;
      return {
        // La coche se pose en dernier : la protection est validée une fois le bouclier complet
        rank: isCheckMark ? 1 : random() * 0.8,
        // Légère courbure : les bords reculent comme sur un vrai bouclier
        settled: { x, y, z: z - x * x * 0.05 + (isCheckMark ? 0.22 : 0), rotationX: 0, rotationY: x * 0.08, rotationZ: 0 },
        scattered: {
          x: Math.cos(angle) * (5 + random() * 3),
          y: 3 + random() * 6,
          z: z + Math.sin(angle) * 4,
          rotationX: random() * 4,
          rotationY: random() * 4,
          rotationZ: random() * 4
        }
      };
    });
  }

  update(progress: number, time: number): void {
    this.flights.forEach(({ scattered, settled, rank }, index) => {
      const landing = smoothstep(getStaggeredProgress(progress, rank));
      const floating = { ...scattered, y: scattered.y + Math.sin(time * 0.8 + index) * 0.2 };
      this.blocks.setPlacement(index, mixPlacements(floating, settled, landing));
    });
  }
}
