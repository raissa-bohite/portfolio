import { describe, expect, it } from 'vitest';
import { CAMERA_POSES, getScrollProgress, getStaggeredProgress, getStoryState } from '../src/lib/story/story-timeline';

describe('getStoryState', () => {
  it('commence avec des lettres éparses et la première pose de caméra', () => {
    // Arrange
    const progress = 0;
    // Act
    const state = getStoryState(progress);
    // Assert
    expect(state).toEqual({ assembly: 0, conversion: 0, bridge: 0, camera: CAMERA_POSES[0] });
  });

  it('assemble le mot allemand avant de le convertir en code', () => {
    // Arrange
    const firstChapter = 1 / 3;
    // Act
    const state = getStoryState(firstChapter);
    // Assert
    expect(state.assembly).toBe(1);
    expect(state.conversion).toBe(0);
  });

  it('se termine avec le pont achevé et la dernière pose, même au-delà de la fin', () => {
    // Arrange
    const progress = 1.4;
    // Act
    const state = getStoryState(progress);
    // Assert
    expect(state).toEqual({ assembly: 1, conversion: 1, bridge: 1, camera: CAMERA_POSES.at(-1) });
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
