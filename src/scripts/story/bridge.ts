import type { CanvasTexture } from 'three';
import { getStaggeredProgress, smoothstep, type Vector } from '@/lib/story/story-timeline';
import { GlyphBlocks } from './glyph-blocks';

const BLOCK_SIZE = 1.15;
const DEPARTURE_RADIUS = 8;
const ARRIVAL_RADIUS = 9;

// Pont de lettres entre deux îles : son mot annonce la prochaine étape
export class Bridge {
  readonly blocks: GlyphBlocks;
  private readonly start: Vector;
  private readonly end: Vector;

  constructor(private readonly word: string, from: Vector, to: Vector, atlas: CanvasTexture) {
    const distance = Math.hypot(to[0] - from[0], to[2] - from[2]);
    const pointAt = (ratio: number): Vector => [
      from[0] + (to[0] - from[0]) * ratio,
      from[1] + (to[1] - from[1]) * ratio,
      from[2] + (to[2] - from[2]) * ratio
    ];
    this.start = pointAt(DEPARTURE_RADIUS / distance);
    this.end = pointAt(1 - ARRIVAL_RADIUS / distance);
    this.blocks = new GlyphBlocks({ count: word.length, size: BLOCK_SIZE, face: 'top', atlas, hasShadows: false });
    // Vers la gauche, l'ordre s'inverse pour que le mot se lise toujours de gauche à droite
    const glyphs = to[0] < from[0] ? [...word].reverse() : [...word];
    glyphs.forEach((glyph, index) => {
      this.blocks.setGlyph(index, glyph);
      this.blocks.setColors(index, '#f58540', '#1e0f45');
    });
  }

  update(progress: number, time: number): void {
    this.blocks.group.visible = progress > 0;
    if (progress === 0) return;
    const lastIndex = this.word.length - 1;
    for (let index = 0; index <= lastIndex; index += 1) {
      const rank = index / lastIndex;
      const appearance = smoothstep(getStaggeredProgress(progress, rank));
      const arch = Math.sin(rank * Math.PI) * 1.3;
      const placement = {
        x: this.start[0] + (this.end[0] - this.start[0]) * rank,
        y: this.start[1] + (this.end[1] - this.start[1]) * rank + arch - (1 - appearance) * 3 + Math.sin(time + index) * 0.07,
        z: this.start[2] + (this.end[2] - this.start[2]) * rank,
        // Incliné vers la caméra pour que le mot reste lisible
        rotationX: 0.45,
        rotationY: 0,
        rotationZ: 0
      };
      this.blocks.setPlacement(index, placement, Math.max(0.001, appearance));
    }
  }
}
