import type { Move } from '../types/rubiks';

const ALL_MOVES: Move[] = [
  'U', "U'", 'U2',
  'D', "D'", 'D2',
  'L', "L'", 'L2',
  'R', "R'", 'R2',
  'F', "F'", 'F2',
  'B', "B'", 'B2'
];

export const generateScramble = (length: number = 25): Move[] => {
  const scramble: Move[] = [];
  let lastFace = '';

  for (let i = 0; i < length; i++) {
    let availableMoves = ALL_MOVES;

    // Avoid repeating moves on the same face (e.g. U followed by U')
    if (lastFace) {
      availableMoves = ALL_MOVES.filter(m => m[0] !== lastFace);
    }

    const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
    scramble.push(randomMove);
    lastFace = randomMove[0];
  }

  return scramble;
};
