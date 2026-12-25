export type ShieldCell = { column: number; row: number; isCheckMark: boolean };

// Dessin du bouclier, ligne par ligne : « # » pour un bloc, « x » pour un bloc de la coche
const SHIELD_PATTERN = ['#######', '#####x#', '####x##', '#x#x###', '##x####', '.#####.', '..###..', '...#...'];

export const SHIELD_ROWS = SHIELD_PATTERN.length;
export const SHIELD_COLUMNS = 7;

export function createShieldCells(): ShieldCell[] {
  return SHIELD_PATTERN.flatMap((line, row) =>
    [...line].flatMap((mark, column) => (mark === '.' ? [] : [{ column, row, isCheckMark: mark === 'x' }]))
  );
}
