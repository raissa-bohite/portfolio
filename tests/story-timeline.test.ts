import { describe, expect, it } from 'vitest';
import {
  CAMERA_KEYFRAMES,
  getScrollProgress,
  getStaggeredProgress,
  getStoryState,
  islandChapters,
  islandIds,
  chapterIds,
  LAST_CHAPTER
} from '../src/lib/story/story-timeline';

const atChapter = (chapter: number): number => chapter / LAST_CHAPTER;

describe('getStoryState', () => {
  it('commence avec des lettres éparses, sans pont, sur la première pose', () => {
    // Arrange
    const [firstPose] = CAMERA_KEYFRAMES;
    // Act
    const state = getStoryState(0);
    // Assert
    expect(state).toMatchObject({ assembly: 0, conversion: 0, bridges: [0, 0, 0, 0] });
    expect(state.camera.position).toEqual(firstPose?.position);
  });

  it('assemble le mot allemand avant de le convertir en code', () => {
    // Arrange
    const languageChapter = atChapter(1);
    // Act
    const state = getStoryState(languageChapter);
    // Assert
    expect(state).toMatchObject({ assembly: 1, conversion: 0 });
  });

  it('se termine sur la dernière pose, tout étant en place, même au-delà de la fin', () => {
    // Arrange
    const lastPose = CAMERA_KEYFRAMES.at(-1);
    // Act
    const state = getStoryState(1.4);
    // Assert
    expect(state).toMatchObject({ shield: 1, trophies: 1, screens: 1, greeting: 1, bridges: [0, 0, 0, 0] });
    expect(state.camera.position).toEqual(lastPose?.position);
  });

  it('forme un pont pendant le survol et l efface à l arrivée', () => {
    // Arrange
    const moments = [2, 2.6, 3];
    // Act
    const firstBridge = moments.map((moment) => getStoryState(atChapter(moment)).bridges[0]);
    // Assert
    expect(firstBridge).toEqual([0, 1, 0]);
  });

  it.each(islandIds)('affiche l île %s au chapitre où l on y arrive', (island) => {
    // Arrange
    const chapter = chapterIds.indexOf(islandChapters[island]);
    // Act
    const state = getStoryState(atChapter(chapter));
    // Assert
    expect(state.visibleIslands[island]).toBe(true);
  });

  it('prévoit une pose de caméra pour chaque chapitre', () => {
    // Arrange
    const chapters = chapterIds.map((_, index) => index);
    // Act
    const framedMoments = CAMERA_KEYFRAMES.map((keyframe) => keyframe.at);
    // Assert
    expect(framedMoments).toEqual(expect.arrayContaining(chapters));
  });
});

describe('getStaggeredProgress', () => {
  it.each([0, 0.5, 1])('mène le rang %s de 0 à 1', (rank) => {
    // Arrange
    const [start, end] = [0, 1];
    // Act
    const values = [getStaggeredProgress(start, rank), getStaggeredProgress(end, rank)];
    // Assert
    expect(values[0]).toBe(0);
    expect(values[1]).toBeCloseTo(1);
  });
});

describe('getScrollProgress', () => {
  it.each([
    { top: 100, expected: 0 },
    { top: -1500, expected: 0.5 },
    { top: -4000, expected: 1 }
  ])('vaut $expected quand la section est à $top px', ({ top, expected }) => {
    // Arrange
    const sectionHeight = 4000;
    const viewportHeight = 1000;
    // Act
    const progress = getScrollProgress(top, sectionHeight, viewportHeight);
    // Assert
    expect(progress).toBe(expected);
  });

  it('reste à 0 si la section tient dans l écran', () => {
    // Arrange
    const height = 800;
    // Act
    const progress = getScrollProgress(-50, height, height);
    // Assert
    expect(progress).toBe(0);
  });
});
