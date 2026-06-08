import type { CubeState } from '../types/rubiks';

export const createSolvedCube = (): CubeState => {
  const state: CubeState = [];
  let id = 0;

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        state.push({
          id: id++,
          x,
          y,
          z,
          stickers: {
            R: x === 1 ? 'red' : 'black',
            L: x === -1 ? 'orange' : 'black',
            U: y === 1 ? 'white' : 'black',
            D: y === -1 ? 'yellow' : 'black',
            F: z === 1 ? 'green' : 'black',
            B: z === -1 ? 'blue' : 'black',
          }
        });
      }
    }
  }
  return state;
};

export const isSolved = (state: CubeState): boolean => {
  const solvedState = createSolvedCube();

  for (const solvedCubelet of solvedState) {
    const currentCubelet = state.find(c => c.id === solvedCubelet.id);
    if (!currentCubelet) return false;

    if (currentCubelet.x !== solvedCubelet.x ||
        currentCubelet.y !== solvedCubelet.y ||
        currentCubelet.z !== solvedCubelet.z) {
      return false;
    }

    // Check if orientation is correct by comparing stickers, though position is usually enough
    // because it's impossible to have correct position with wrong orientation on all pieces.
    // However, centers can rotate, but we can check if stickers match.
    for (const face of ['U', 'D', 'L', 'R', 'F', 'B'] as const) {
      if (currentCubelet.stickers[face] !== solvedCubelet.stickers[face]) {
        return false;
      }
    }
  }

  return true;
};
