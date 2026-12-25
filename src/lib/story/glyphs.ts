// Caractères gravés sur les blocs : l'alphabet allemand d'abord, les signes du code ensuite
export const LANGUAGE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß';
export const CODE_GLYPHS = '{}<>/;()=[]01#&+';
// Les deux mots ont la même longueur : chaque bloc du premier devient un signe du second
export const LANGUAGE_WORD = 'VERSTEHEN';
export const CODE_WORD = 'build();_';
export const STACK_WORD = 'FULL-STACK';
// Un pont par trajet entre deux îles ; « HORIZON » s'écrit de la même façon dans les trois langues
export const BRIDGE_WORDS = ['DIGIFEMMES', 'WECODE', 'FREEWAN', 'HORIZON'] as const;

export const ATLAS_COLUMNS = 8;
export const ATLAS_GLYPHS: readonly string[] = [
  ...new Set([...LANGUAGE_GLYPHS, ...CODE_GLYPHS, ...LANGUAGE_WORD, ...CODE_WORD, ...STACK_WORD, ...BRIDGE_WORDS.join('')])
];

export function getGlyphIndex(glyph: string): number {
  const index = ATLAS_GLYPHS.indexOf(glyph);
  if (index === -1) throw new Error(`Glyph missing from atlas: ${glyph}`);
  return index;
}

// Décalage de la case dans la texture ; l'axe vertical des textures part du bas
export function getGlyphOffset(index: number): { u: number; v: number } {
  const column = index % ATLAS_COLUMNS;
  const row = Math.floor(index / ATLAS_COLUMNS);
  return { u: column / ATLAS_COLUMNS, v: 1 - (row + 1) / ATLAS_COLUMNS };
}
