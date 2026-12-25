import { Group, type CanvasTexture } from 'three';
import { CODE_GLYPHS, LANGUAGE_GLYPHS } from '@/lib/story/glyphs';
import {
  createIslandBlocks,
  createRandom,
  type BlockTone,
  type IslandBlock,
  type IslandOptions,
  type Placement
} from '@/lib/story/island-layout';
import { getStaggeredProgress, smoothstep } from '@/lib/story/story-timeline';
import { createColumns, GlyphBlocks } from './glyph-blocks';
import { mixPlacements } from './placement';

export const toneColors: Record<BlockTone, { surface: string; ink: string }> = {
  light: { surface: '#fbf9ff', ink: '#6d3fd6' },
  lilac: { surface: '#c9b8fa', ink: '#36188a' },
  brand: { surface: '#7d50e4', ink: '#ffffff' },
  accent: { surface: '#f58540', ink: '#1e0f45' }
};

const CAP_SIZE = 0.96;
const FULL_TURN = Math.PI * 2;

function pickGlyph(glyphs: string, draw: number): string {
  return glyphs.charAt(Math.floor(draw * glyphs.length));
}

type LetterIslandOptions = IslandOptions & { atlas: CanvasTexture; hasShadows: boolean; glyphs?: string };

// Terrain fait de caractères d'imprimerie, dont chaque bloc peut se retourner de la langue vers le code
export class LetterIsland {
  readonly group = new Group();
  private readonly blocks: IslandBlock[];
  private readonly caps: GlyphBlocks;
  private readonly hasFloatingBlocks: boolean;
  private readonly initialGlyphs: string[];
  private readonly codeGlyphs: string[];
  private lastUpdate = { assembly: -1, conversion: -1 };

  constructor({ atlas, hasShadows, glyphs = LANGUAGE_GLYPHS, ...layout }: LetterIslandOptions) {
    this.blocks = createIslandBlocks(layout);
    this.hasFloatingBlocks = this.blocks.some((block) => block.scattered);
    const random = createRandom(layout.seed + 1);
    this.initialGlyphs = this.blocks.map(() => pickGlyph(glyphs, random()));
    this.codeGlyphs = this.blocks.map(() => pickGlyph(CODE_GLYPHS, random()));
    this.caps = new GlyphBlocks({ count: this.blocks.length, size: CAP_SIZE, face: 'top', atlas, hasShadows });
    this.blocks.forEach((block, index) => {
      const { surface, ink } = toneColors[block.tone];
      this.caps.setColors(index, surface, ink);
    });
    const columns = this.blocks.map(({ x, z, top, depth }) => ({ x, z, top: top - CAP_SIZE, depth }));
    this.group.add(createColumns(columns, '#a58cf0', '#4a23a0'), this.caps.group);
    this.update(0, 0, 0);
  }

  update(assembly: number, conversion: number, time: number): void {
    // Une île posée ne change plus : ses matrices ne sont pas recalculées à chaque image
    const isUnchanged = this.lastUpdate.assembly === assembly && this.lastUpdate.conversion === conversion;
    if (isUnchanged && (assembly === 1 || !this.hasFloatingBlocks)) return;
    this.lastUpdate = { assembly, conversion };
    this.blocks.forEach((block, index) => {
      const turn = smoothstep(getStaggeredProgress(conversion, block.wave));
      const settled: Placement = {
        x: block.x,
        // Le bloc se soulève pendant qu'il tourne, sinon il traverserait ses voisins
        y: block.top - CAP_SIZE / 2 + Math.sin(turn * Math.PI) * 0.9,
        z: block.z,
        rotationX: turn * FULL_TURN,
        rotationY: 0,
        rotationZ: 0
      };
      // Échange du caractère à mi-tour, quand la face gravée regarde vers le bas
      const glyph = turn >= 0.5 ? this.codeGlyphs[index] : this.initialGlyphs[index];
      if (glyph) this.caps.setGlyph(index, glyph);
      this.caps.setPlacement(index, this.getAssembledPlacement(block, settled, assembly, index, time));
    });
  }

  private getAssembledPlacement(block: IslandBlock, settled: Placement, assembly: number, index: number, time: number): Placement {
    if (!block.scattered) return settled;
    const landing = smoothstep(getStaggeredProgress(assembly, 1 - block.wave));
    const floating = { ...block.scattered, y: block.scattered.y + Math.sin(time * 0.8 + index) * 0.18 };
    return mixPlacements(floating, settled, landing);
  }
}
