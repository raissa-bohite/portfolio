import type { Placement } from '@/lib/story/island-layout';

function mix(from: number, to: number, ratio: number): number {
  return from + (to - from) * ratio;
}

export function mixPlacements(from: Placement, to: Placement, ratio: number): Placement {
  return {
    x: mix(from.x, to.x, ratio),
    y: mix(from.y, to.y, ratio),
    z: mix(from.z, to.z, ratio),
    rotationX: mix(from.rotationX, to.rotationX, ratio),
    rotationY: mix(from.rotationY, to.rotationY, ratio),
    rotationZ: mix(from.rotationZ, to.rotationZ, ratio)
  };
}
