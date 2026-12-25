export type Vector = readonly [number, number, number];
export type CameraPose = { position: Vector; target: Vector };
type CameraKeyframe = CameraPose & { at: number };

export const chapterIds = ['opening', 'language', 'method', 'code', 'security', 'awards', 'products', 'horizon'] as const;
export type ChapterId = (typeof chapterIds)[number];
export const LAST_CHAPTER = chapterIds.length - 1;

export const islandIds = ['bouake', 'digifemmes', 'wecode', 'freewan', 'horizon'] as const;
export type IslandId = (typeof islandIds)[number];

// Les îles alternent de part et d'autre du trajet : la suivante apparaît toujours au loin
export const ISLAND_POSITIONS: Record<IslandId, Vector> = {
  bouake: [0, 0, 0],
  digifemmes: [18, -1, -19],
  wecode: [2, 1, -42],
  freewan: [24, 0, -62],
  horizon: [6, 3, -86]
};

// Chapitre où l'on arrive sur chaque île, pour la navigation
export const islandChapters: Record<IslandId, ChapterId> = {
  bouake: 'language',
  digifemmes: 'code',
  wecode: 'security',
  freewan: 'products',
  horizon: 'horizon'
};

// Une île n'est dessinée que pendant les chapitres où elle peut être à l'écran
const ISLAND_VISIBILITY: Record<IslandId, readonly [number, number]> = {
  bouake: [-1, 3],
  digifemmes: [0, 4],
  wecode: [2.1, 5.9],
  freewan: [3.3, 6.9],
  horizon: [5.2, 8]
};

function around(island: IslandId, position: Vector, target: Vector): CameraPose {
  const origin = ISLAND_POSITIONS[island];
  const place = ([x, y, z]: Vector): Vector => [origin[0] + x, origin[1] + y, origin[2] + z];
  return { position: place(position), target: place(target) };
}

// Les poses entières cadrent un chapitre ; les demi-poses survolent le pont vers l'île suivante
export const CAMERA_KEYFRAMES: readonly CameraKeyframe[] = [
  { at: 0, ...around('bouake', [2.5, 8, 23.5], [0, 1.3, 0]) },
  { at: 1, ...around('bouake', [-3, 4.2, 20], [0, 1, 1]) },
  { at: 2, ...around('bouake', [5, 14.5, 16.5], [0, 0, 0.4]) },
  { at: 2.5, ...around('bouake', [-2, 13, 27], [6, -0.8, -7]) },
  { at: 3, ...around('digifemmes', [3.5, 5.5, 20], [0, 1.4, 1]) },
  { at: 3.5, ...around('digifemmes', [5, 12, 26], [-8, 0, -10]) },
  { at: 4, ...around('wecode', [-3.5, 5, 21], [0, 2.7, 0]) },
  { at: 5, ...around('wecode', [3, 5.4, 19], [0, 2.9, 2]) },
  { at: 5.5, ...around('wecode', [-4, 12, 26], [10, 0, -10]) },
  { at: 6, ...around('freewan', [-2.5, 5, 21], [0, 3, 0]) },
  { at: 6.5, ...around('freewan', [4, 12, 26], [-8, 1, -10]) },
  { at: 7, ...around('horizon', [4, 7, 22], [0, 2, 0]) }
];

// Bornes en chapitres : 1,32 signifie « un tiers du trajet entre les chapitres 1 et 2 »
const RANGES = {
  assembly: [0.18, 0.9],
  conversion: [1.32, 2.04],
  stack: [2.55, 3],
  shield: [3.45, 4],
  trophies: [4.35, 4.95],
  screens: [5.4, 6],
  greeting: [6.45, 7]
} as const;
// Chaque pont se forme pendant le survol, puis s'efface avant l'arrivée pour laisser voir l'île
const BRIDGE_CROSSINGS = [2, 3, 5, 6] as const;
const BRIDGE_APPEARANCE = [0.15, 0.5] as const;
const BRIDGE_RETREAT = [0.7, 0.95] as const;

export type StoryState = Record<keyof typeof RANGES, number> & {
  bridges: number[];
  visibleIslands: Record<IslandId, boolean>;
  camera: CameraPose;
};

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(value: number): number {
  const clamped = clamp01(value);
  return clamped * clamped * (3 - 2 * clamped);
}

function progressWithin(position: number, [start, end]: readonly [number, number]): number {
  return clamp01((position - start) / (end - start));
}

function mixVectors(from: Vector, to: Vector, ratio: number): Vector {
  return [from[0] + (to[0] - from[0]) * ratio, from[1] + (to[1] - from[1]) * ratio, from[2] + (to[2] - from[2]) * ratio];
}

function getCameraPose(position: number): CameraPose {
  const nextIndex = Math.max(1, CAMERA_KEYFRAMES.findIndex((keyframe) => keyframe.at >= position));
  const from = CAMERA_KEYFRAMES[nextIndex - 1] as CameraKeyframe;
  const to = CAMERA_KEYFRAMES[nextIndex] as CameraKeyframe;
  const ratio = smoothstep(progressWithin(position, [from.at, to.at]));
  return { position: mixVectors(from.position, to.position, ratio), target: mixVectors(from.target, to.target, ratio) };
}

export function getStoryState(progress: number): StoryState {
  const position = clamp01(progress) * LAST_CHAPTER;
  const isIslandVisible = (id: IslandId): boolean => position >= ISLAND_VISIBILITY[id][0] && position <= ISLAND_VISIBILITY[id][1];
  return {
    assembly: progressWithin(position, RANGES.assembly),
    conversion: progressWithin(position, RANGES.conversion),
    stack: progressWithin(position, RANGES.stack),
    shield: progressWithin(position, RANGES.shield),
    trophies: progressWithin(position, RANGES.trophies),
    screens: progressWithin(position, RANGES.screens),
    greeting: progressWithin(position, RANGES.greeting),
    bridges: BRIDGE_CROSSINGS.map(
      (chapter) => progressWithin(position - chapter, BRIDGE_APPEARANCE) - progressWithin(position - chapter, BRIDGE_RETREAT)
    ),
    visibleIslands: {
      bouake: isIslandVisible('bouake'),
      digifemmes: isIslandVisible('digifemmes'),
      wecode: isIslandVisible('wecode'),
      freewan: isIslandVisible('freewan'),
      horizon: isIslandVisible('horizon')
    },
    camera: getCameraPose(position)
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
