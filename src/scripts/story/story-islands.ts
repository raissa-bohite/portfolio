import { Group, type CanvasTexture } from 'three';
import { CODE_GLYPHS, CODE_WORD, LANGUAGE_GLYPHS, LANGUAGE_WORD, STACK_WORD } from '@/lib/story/glyphs';
import { getTerrainHeight } from '@/lib/story/island-layout';
import { ISLAND_POSITIONS, type IslandId, type StoryState } from '@/lib/story/story-timeline';
import { LetterIsland } from './letter-island';
import { Crane, Laptop, ProjectScreens, TrophyRow } from './props';
import { createOpenBook, createTree } from './scenery';
import { Shield } from './shield';
import { WordBlocks } from './word-blocks';

export type StoryIsland = { id: IslandId; group: Group; update: (state: StoryState, time: number) => void };
export type StoryContent = { greeting: string; projectImageUrls: readonly string[] };
type BuildContext = StoryContent & { atlas: CanvasTexture; hasShadows: boolean };

const SUMMIT_Z = -2;
const VIOLET_FOLIAGE = '#8b63ea';
const DEEP_FOLIAGE = '#6d3fd6';
const ORANGE_FOLIAGE = '#f58540';

function createIslandGroup(id: IslandId): Group {
  const group = new Group();
  group.position.set(...ISLAND_POSITIONS[id]);
  return group;
}

// Île 1 : la langue, qui se convertit en code
function createLanguageIsland({ atlas, hasShadows }: BuildContext): StoryIsland {
  const hillHeight = 2.8;
  const terrain = new LetterIsland({ radius: 7.4, hillHeight, scatterRatio: 0.16, seed: 21, atlas, hasShadows });
  const word = new WordBlocks({ word: LANGUAGE_WORD, convertedWord: CODE_WORD, size: 1.12, z: 4.4, seed: 11, atlas, hasShadows });
  const group = createIslandGroup('bouake');
  group.add(
    terrain.group,
    word.blocks.group,
    createOpenBook([0, getTerrainHeight(0, SUMMIT_Z, hillHeight) + 0.62, SUMMIT_Z], hasShadows),
    createTree([-5, 0, 0], 1.15, VIOLET_FOLIAGE, hasShadows),
    createTree([5, 0, -1], 1.35, DEEP_FOLIAGE, hasShadows),
    createTree([-4, 0, -4], 0.95, ORANGE_FOLIAGE, hasShadows)
  );
  return {
    id: 'bouake',
    group,
    update: (state, time) => {
      terrain.update(state.assembly, state.conversion, time);
      word.update(state.assembly, state.conversion, time);
    }
  };
}

// Île 2 : la formation full-stack, un ordinateur dont le code s'écrit
function createCodeIsland({ atlas, hasShadows }: BuildContext): StoryIsland {
  const hillHeight = 1.4;
  const terrain = new LetterIsland({ radius: 6.9, hillHeight, scatterRatio: 0, seed: 8, atlas, hasShadows, glyphs: CODE_GLYPHS });
  const word = new WordBlocks({ word: STACK_WORD, size: 0.98, z: 4.2, seed: 12, atlas, hasShadows });
  const laptop = new Laptop([0, getTerrainHeight(0, SUMMIT_Z, hillHeight) + 0.1, SUMMIT_Z - 0.6], hasShadows);
  const group = createIslandGroup('digifemmes');
  group.add(
    terrain.group,
    word.blocks.group,
    laptop.group,
    createTree([-5, 0, 0], 1, ORANGE_FOLIAGE, hasShadows),
    createTree([5, 0, -2], 1.2, VIOLET_FOLIAGE, hasShadows)
  );
  return {
    id: 'digifemmes',
    group,
    update: (state, time) => {
      word.update(state.stack, 0, time);
      laptop.update(state.stack);
    }
  };
}

// Île 3 : la cybersécurité et les prix de hackathon
function createSecurityIsland({ atlas, hasShadows }: BuildContext): StoryIsland {
  const hillHeight = 1.05;
  const terrain = new LetterIsland({ radius: 6.9, hillHeight, scatterRatio: 0, seed: 14, atlas, hasShadows, glyphs: CODE_GLYPHS });
  const shield = new Shield(atlas, hasShadows, getTerrainHeight(0, SUMMIT_Z, hillHeight), SUMMIT_Z + 0.6);
  const trophies = new TrophyRow(4, hasShadows);
  const group = createIslandGroup('wecode');
  group.add(terrain.group, shield.blocks.group, trophies.group, createTree([-5, 0, -1], 1.1, DEEP_FOLIAGE, hasShadows), createTree([5, 0, -2], 0.95, ORANGE_FOLIAGE, hasShadows));
  return {
    id: 'wecode',
    group,
    update: (state, time) => {
      shield.update(state.shield, time);
      trophies.update(state.trophies);
    }
  };
}

// Île 4 : les produits en ligne, sur des écrans flottants
function createProductIsland({ atlas, hasShadows, projectImageUrls }: BuildContext): StoryIsland {
  const terrain = new LetterIsland({ radius: 7.2, hillHeight: 1.05, scatterRatio: 0, seed: 27, atlas, hasShadows, glyphs: CODE_GLYPHS });
  const screens = new ProjectScreens(projectImageUrls, hasShadows);
  const group = createIslandGroup('freewan');
  group.add(terrain.group, screens.group, createTree([-3, 0, 5], 0.6, ORANGE_FOLIAGE, hasShadows), createTree([4, 0, 5], 0.7, VIOLET_FOLIAGE, hasShadows));
  return {
    id: 'freewan',
    group,
    update: (state, time) => {
      screens.load();
      screens.update(state.screens, time);
    }
  };
}

// Île 5 : l'avenir, un chantier où langue et code se mêlent ; ses blocs restent en suspens
function createHorizonIsland({ atlas, hasShadows, greeting }: BuildContext): StoryIsland {
  const hillHeight = 1.75;
  const terrain = new LetterIsland({ radius: 6.9, hillHeight, scatterRatio: 0.3, seed: 33, atlas, hasShadows, glyphs: LANGUAGE_GLYPHS + CODE_GLYPHS });
  const word = new WordBlocks({ word: greeting, size: 1.2, z: 4.2, seed: 15, atlas, hasShadows });
  const crane = new Crane([-2, getTerrainHeight(-2, SUMMIT_Z, hillHeight), SUMMIT_Z], hasShadows);
  const group = createIslandGroup('horizon');
  group.add(terrain.group, word.blocks.group, crane.group, createTree([5, 0, 0], 1.1, VIOLET_FOLIAGE, hasShadows));
  return {
    id: 'horizon',
    group,
    update: (state, time) => {
      // À moitié assemblée : une partie des blocs attend encore sa place
      terrain.update(state.greeting * 0.6, 0, time);
      word.update(state.greeting, 0, time);
      crane.update(time);
    }
  };
}

export function createStoryIslands(context: BuildContext): StoryIsland[] {
  return [
    createLanguageIsland(context),
    createCodeIsland(context),
    createSecurityIsland(context),
    createProductIsland(context),
    createHorizonIsland(context)
  ];
}
