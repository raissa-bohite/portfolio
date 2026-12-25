import { describe, expect, it } from 'vitest';
import {
  ATLAS_COLUMNS,
  ATLAS_GLYPHS,
  BRIDGE_WORDS,
  CODE_GLYPHS,
  CODE_WORD,
  getGlyphIndex,
  getGlyphOffset,
  LANGUAGE_GLYPHS,
  LANGUAGE_WORD,
  STACK_WORD
} from '../src/lib/story/glyphs';
import { getDictionary } from '../src/i18n/translate';
import { createShieldCells, SHIELD_COLUMNS } from '../src/lib/story/shield-layout';
import { createIslandBlocks, getTerrainHeight } from '../src/lib/story/island-layout';

const options = { radius: 7, hillHeight: 2.8, scatterRatio: 0.3, seed: 21 };

describe('createIslandBlocks', () => {
  it('donne la même île pour la même graine', () => {
    // Arrange
    const reference = createIslandBlocks(options);
    // Act
    const blocks = createIslandBlocks(options);
    // Assert
    expect(blocks).toEqual(reference);
  });

  it('ne fait flotter aucun bloc sur la terrasse du mot', () => {
    // Arrange
    const blocks = createIslandBlocks(options);
    // Act
    const floatingOnTerrace = blocks.filter((block) => block.z >= 2 && block.scattered);
    // Assert
    expect(blocks.some((block) => block.scattered)).toBe(true);
    expect(floatingOnTerrace).toEqual([]);
  });
});

describe('getTerrainHeight', () => {
  it('garde la terrasse plate et place le sommet à l arrière', () => {
    // Arrange
    const hillHeight = 2.8;
    // Act
    const heights = [getTerrainHeight(0, 4, hillHeight), getTerrainHeight(0, -2, hillHeight)];
    // Assert
    expect(heights[0]).toBe(0);
    expect(heights[1]).toBeCloseTo(hillHeight);
  });
});

describe('caractères', () => {
  it('le mot allemand et le mot de code ont la même longueur', () => {
    // Arrange
    const languageLength = LANGUAGE_WORD.length;
    // Act
    const codeLength = CODE_WORD.length;
    // Assert
    expect(codeLength).toBe(languageLength);
  });

  it('chaque caractère a sa place dans la texture', () => {
    // Arrange
    const greetings = (['fr', 'en', 'de'] as const).map((locale) => getDictionary(locale).home.voyage.greeting).join('');
    const glyphs = [...LANGUAGE_GLYPHS, ...CODE_GLYPHS, ...LANGUAGE_WORD, ...CODE_WORD, ...STACK_WORD, ...BRIDGE_WORDS.join(''), ...greetings];
    // Act
    const offsets = glyphs.map((glyph) => getGlyphOffset(getGlyphIndex(glyph)));
    // Assert
    expect(ATLAS_GLYPHS.length).toBeLessThanOrEqual(ATLAS_COLUMNS ** 2);
    expect(offsets.every(({ u, v }) => u >= 0 && u < 1 && v >= 0 && v < 1)).toBe(true);
  });
});

describe('createShieldCells', () => {
  it('dessine un bouclier symétrique avec une coche', () => {
    // Arrange
    const mirror = (column: number): number => SHIELD_COLUMNS - 1 - column;
    // Act
    const cells = createShieldCells();
    // Assert
    const isSymmetric = cells.every((cell) => cells.some((other) => other.row === cell.row && other.column === mirror(cell.column)));
    expect(isSymmetric).toBe(true);
    expect(cells.filter((cell) => cell.isCheckMark)).toHaveLength(5);
  });
});
