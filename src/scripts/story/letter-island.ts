import { Group, type CanvasTexture } from 'three';
import { CODE_GLYPHS, CODE_WORD, LANGUAGE_GLYPHS, LANGUAGE_WORD } from '@/lib/story/glyphs';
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

const toneColors: Record<BlockTone, { surface: string; ink: string }> = {
  light: { surface: '#fbf9ff', ink: '#6d3fd6' },
  lilac: { surface: '#c9b8fa', ink: '#36188a' },
  brand: { surface: '#7d50e4', ink: '#ffffff' },
  accent: { surface: '#f58540', ink: '#1e0f45' }
};

const CAP_SIZE = 0.96;
const WORD_SIZE = 1.12;
const WORD_SPACING = 1.2;
const WORD_Z = 4.4;
const FULL_TURN = Math.PI * 2;

function pickGlyph(glyphs: string, draw: number): string {
  return glyphs.charAt(Math.floor(draw * glyphs.length));
}

function mix(from: number, to: number, ratio: number): number {
  return from + (to - from) * ratio;
}

function mixPlacements(from: Placement, to: Placement, ratio: number): Placement {
  return {
    x: mix(from.x, to.x, ratio),
    y: mix(from.y, to.y, ratio),
    z: mix(from.z, to.z, ratio),
    rotationX: mix(from.rotationX, to.rotationX, ratio),
    rotationY: mix(from.rotationY, to.rotationY, ratio),
    rotationZ: mix(from.rotationZ, to.rotationZ, ratio)
  };
}

type LetterIslandOptions = IslandOptions & { atlas: CanvasTexture; hasShadows: boolean; glyphs?: string };

// Terrain fait de caractères d'imprimerie, dont chaque bloc peut se retourner de la langue vers le code
export class LetterIsland {
  readonly group = new Group();
  private readonly blocks: IslandBlock[];
  private readonly caps: GlyphBlocks;
  private readonly initialGlyphs: string[];
  private readonly codeGlyphs: string[];

  constructor({ atlas, hasShadows, glyphs = LANGUAGE_GLYPHS, ...layout }: LetterIslandOptions) {
    this.blocks = createIslandBlocks(layout);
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

// Le mot posé sur la terrasse : VERSTEHEN, puis build();_
export class WordBlocks {
  readonly blocks: GlyphBlocks;
  private readonly scattered: Placement[];

  constructor(atlas: CanvasTexture, hasShadows: boolean) {
    const random = createRandom(11);
    this.blocks = new GlyphBlocks({ count: LANGUAGE_WORD.length, size: WORD_SIZE, face: 'front', atlas, hasShadows });
    this.scattered = [...LANGUAGE_WORD].map((_, index) => {
      this.blocks.setColors(index, '#f58540', '#1e0f45');
      return {
        x: (index - (LANGUAGE_WORD.length - 1) / 2) * 1.38,
        y: 2.3 + random() * 1.7,
        z: WORD_Z + random() * 0.8,
        rotationX: (random() - 0.5) * 0.9,
        rotationY: (random() - 0.5) * 0.9,
        rotationZ: (random() - 0.5) * 0.9
      };
    });
    this.update(0, 0, 0);
  }

  update(assembly: number, conversion: number, time: number): void {
    const lastIndex = LANGUAGE_WORD.length - 1;
    this.scattered.forEach((scattered, index) => {
      const rank = index / lastIndex;
      const landing = smoothstep(getStaggeredProgress(assembly, rank));
      const turn = smoothstep(getStaggeredProgress(conversion, rank));
      const settled: Placement = {
        x: (index - lastIndex / 2) * WORD_SPACING,
        y: WORD_SIZE / 2 + Math.sin(turn * Math.PI) * 1.1,
        z: WORD_Z,
        rotationX: turn * FULL_TURN,
        rotationY: 0,
        rotationZ: 0
      };
      const floating = { ...scattered, y: scattered.y + Math.sin(time * 0.9 + index * 1.3) * 0.22 };
      this.blocks.setGlyph(index, (turn >= 0.5 ? CODE_WORD : LANGUAGE_WORD).charAt(index));
      this.blocks.setPlacement(index, mixPlacements(floating, settled, landing));
    });
  }
}
