import type { CubeState, Move, Face, CubeletStickers } from '../types/rubiks';

const rotateX = (c: CubeletStickers, dir: 1 | -1): CubeletStickers => {
  if (dir === 1) {
    return { ...c, U: c.F, B: c.U, D: c.B, F: c.D };
  } else {
    return { ...c, U: c.B, F: c.U, D: c.F, B: c.D };
  }
};

const rotateY = (c: CubeletStickers, dir: 1 | -1): CubeletStickers => {
  if (dir === 1) {
    return { ...c, F: c.R, L: c.F, B: c.L, R: c.B };
  } else {
    return { ...c, F: c.L, R: c.F, B: c.R, L: c.B };
  }
};

const rotateZ = (c: CubeletStickers, dir: 1 | -1): CubeletStickers => {
  if (dir === 1) {
    return { ...c, U: c.L, R: c.U, D: c.R, L: c.D };
  } else {
    return { ...c, U: c.R, L: c.U, D: c.L, R: c.D };
  }
};

export const applyMove = (state: CubeState, move: Move): CubeState => {
  const face = move[0] as Face;
  const isPrime = move.includes("'");
  const isDouble = move.includes("2");


  const actualRotations = isDouble ? 2 : (isPrime ? 3 : 1); // For easier positive loops

  let newState = [...state.map(c => ({ ...c, stickers: { ...c.stickers } }))];

  for (let i = 0; i < actualRotations; i++) {
    newState = newState.map(cubelet => {
      let { x, y, z, stickers } = cubelet;

      switch (face) {
        case 'R':
          if (x === 1) {
            stickers = rotateX(stickers, 1);
            return { ...cubelet, y: z, z: -y, stickers };
          }
          break;
        case 'L':
          if (x === -1) {
            stickers = rotateX(stickers, -1);
            return { ...cubelet, y: -z, z: y, stickers };
          }
          break;
        case 'U':
          if (y === 1) {
            stickers = rotateY(stickers, -1);
            return { ...cubelet, x: z, z: -x, stickers };
          }
          break;
        case 'D':
          if (y === -1) {
            stickers = rotateY(stickers, 1);
            return { ...cubelet, x: -z, z: x, stickers };
          }
          break;
        case 'F':
          if (z === 1) {
            stickers = rotateZ(stickers, -1);
            return { ...cubelet, x: -y, y: x, stickers };
          }
          break;
        case 'B':
          if (z === -1) {
            stickers = rotateZ(stickers, 1);
            return { ...cubelet, x: y, y: -x, stickers };
          }
          break;
      }
      return cubelet;
    });
  }

  return newState;
};

export const applyMoves = (state: CubeState, moves: Move[]): CubeState => {
  return moves.reduce((currState, move) => applyMove(currState, move), state);
};

export const invertMove = (move: Move): Move => {
  if (move.includes("'")) return move[0] as Move;
  if (move.includes("2")) return move;
  return `${move}'` as Move;
};

export const invertSequence = (moves: Move[]): Move[] => {
  return [...moves].reverse().map(invertMove);
};
