type Vector = readonly [number, number, number];
export type CameraPose = { position: Vector; target: Vector };
export type StoryState = {
  // 0 : lettres éparses, 1 : mot et île assemblés
  assembly: number;
  // 0 : langue, 1 : code
  conversion: number;
  // Pont de lettres vers l'île suivante
  bridge: number;
  camera: CameraPose;
};

// Une pose par chapitre, dans l'ordre du récit
export const CAMERA_POSES: readonly CameraPose[] = [
  { position: [2.5, 8, 23.5], target: [0, 1.3, 0] },
  { position: [-3, 4.2, 20], target: [0, 1, 1] },
  { position: [5, 14.5, 16.5], target: [0, 0, 0.4] },
  { position: [-2, 13, 27], target: [6, -0.8, -7] }
];

const ASSEMBLY_RANGE = [0.06, 0.3] as const;
const CONVERSION_RANGE = [0.44, 0.68] as const;
const BRIDGE_RANGE = [0.74, 0.96] as const;

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(value: number): number {
  const clamped = clamp01(value);
  return clamped * clamped * (3 - 2 * clamped);
}

function progressWithin(progress: number, [start, end]: readonly [number, number]): number {
  return clamp01((progress - start) / (end - start));
}

function mixVectors(from: Vector, to: Vector, ratio: number): Vector {
  return [from[0] + (to[0] - from[0]) * ratio, from[1] + (to[1] - from[1]) * ratio, from[2] + (to[2] - from[2]) * ratio];
}

function getCameraPose(progress: number): CameraPose {
  const lastIndex = CAMERA_POSES.length - 1;
  const scaled = clamp01(progress) * lastIndex;
  const index = Math.min(Math.floor(scaled), lastIndex - 1);
  const from = CAMERA_POSES[index] as CameraPose;
  const to = CAMERA_POSES[index + 1] as CameraPose;
  const ratio = smoothstep(scaled - index);
  return { position: mixVectors(from.position, to.position, ratio), target: mixVectors(from.target, to.target, ratio) };
}

export function getStoryState(progress: number): StoryState {
  return {
    assembly: progressWithin(progress, ASSEMBLY_RANGE),
    conversion: progressWithin(progress, CONVERSION_RANGE),
    bridge: progressWithin(progress, BRIDGE_RANGE),
    camera: getCameraPose(progress)
  };
}

// Avancement propre à un élément dans une vague : les rangs faibles partent d'abord, tous finissent à 1
export function getStaggeredProgress(progress: number, rank: number, overlap = 0.45): number {
  return clamp01((progress - rank * (1 - overlap)) / overlap);
}

// Avancement du défilement dans la section : 0 quand elle touche le haut de l'écran, 1 quand son bas atteint le bas
export function getScrollProgress(sectionTop: number, sectionHeight: number, viewportHeight: number): number {
  const distance = sectionHeight - viewportHeight;
  return distance <= 0 ? 0 : clamp01(-sectionTop / distance);
}
