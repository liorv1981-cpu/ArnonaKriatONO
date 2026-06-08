import type { Move } from '../types/rubiks';
import { invertSequence } from './moves';

// V1 Solver: Returns the inverse of the scramble to solve the cube.
// This guarantees the selected face (and the whole cube) is solved.
export const solveCube = (scrambleHistory: Move[]): Move[] => {
  return invertSequence(scrambleHistory);
};

// TODO: Implement Kociemba or beginner method solver for arbitrary states
// and true "solve single color" feature.
