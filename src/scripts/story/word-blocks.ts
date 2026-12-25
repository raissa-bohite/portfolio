import type { CanvasTexture } from 'three';
import { createRandom, type Placement } from '@/lib/story/island-layout';
import { getStaggeredProgress, smoothstep } from '@/lib/story/story-timeline';
import { GlyphBlocks } from './glyph-blocks';
import { mixPlacements } from './placement';

const SPACING_RATIO = 1.07;
const FULL_TURN = Math.PI * 2;

type WordBlocksOptions = {
  word: string;
  // Second mot, de même longueur, révélé quand les blocs se retournent
  convertedWord?: string;
  size: number;
  z: number;
  seed: number;
  atlas: CanvasTexture;
  hasShadows: boolean;
};

// Mot posé sur la terrasse d'une île, dont les lettres flottent avant de s'aligner
export class WordBlocks {
  readonly blocks: GlyphBlocks;
  private readonly scattered: Placement[];
  private readonly word: string;
  private readonly convertedWord: string;
  private readonly size: number;
  private readonly z: number;

  constructor({ word, convertedWord = word, size, z, seed, atlas, hasShadows }: WordBlocksOptions) {
    const random = createRandom(seed);
    this.word = word;
    this.convertedWord = convertedWord;
    this.size = size;
    this.z = z;
    this.blocks = new GlyphBlocks({ count: word.length, size, face: 'front', atlas, hasShadows });
    this.scattered = [...word].map((_, index) => {
      this.blocks.setColors(index, '#f58540', '#1e0f45');
      return {
        x: (index - (word.length - 1) / 2) * size * 1.23,
        y: 2.3 + random() * 1.7,
        z: z + random() * 0.8,
        rotationX: (random() - 0.5) * 0.9,
        rotationY: (random() - 0.5) * 0.9,
        rotationZ: (random() - 0.5) * 0.9
      };
    });
  }

  update(assembly: number, conversion: number, time: number): void {
    const lastIndex = Math.max(1, this.word.length - 1);
    this.scattered.forEach((scattered, index) => {
      const rank = index / lastIndex;
      const landing = smoothstep(getStaggeredProgress(assembly, rank));
      const turn = smoothstep(getStaggeredProgress(conversion, rank));
      const settled: Placement = {
        x: (index - lastIndex / 2) * this.size * SPACING_RATIO,
        y: this.size / 2 + Math.sin(turn * Math.PI) * 1.1,
        z: this.z,
        rotationX: turn * FULL_TURN,
        rotationY: 0,
        rotationZ: 0
      };
      const floating = { ...scattered, y: scattered.y + Math.sin(time * 0.9 + index * 1.3) * 0.22 };
      this.blocks.setGlyph(index, (turn >= 0.5 ? this.convertedWord : this.word).charAt(index));
      this.blocks.setPlacement(index, mixPlacements(floating, settled, landing));
    });
  }
}
