import { create } from 'zustand';
import type { CubeState, Move, Color } from '../types/rubiks';
import { createSolvedCube } from '../lib/cubeState';
import { applyMove } from '../lib/moves';
import { generateScramble } from '../lib/scramble';
import { solveCube } from '../lib/solver';

interface GameState {
  cubeState: CubeState;
  scrambleHistory: Move[];
  animationQueue: Move[];
  isAnimating: boolean;
  selectedColor: Color;
  statusText: string;

  // Actions
  resetCube: () => void;
  solveCubeAction: () => void;
  setSelectedColor: (c: Color) => void;
  enqueueMove: (m: Move) => void;
  dequeueMove: () => Move | undefined;
  applyMoveToState: (m: Move) => void;
  setIsAnimating: (animating: boolean) => void;
  setStatusText: (text: string) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  cubeState: createSolvedCube(),
  scrambleHistory: [],
  animationQueue: [],
  isAnimating: false,
  selectedColor: 'white',
  statusText: '',

  resetCube: () => {
    // Generate new scramble
    const scramble = generateScramble(25);

    // Start with solved state
    let newState = createSolvedCube();

    // Apply scramble immediately to internal state
    // We could animate it, but for a fast reset, we can just set it.
    for (const m of scramble) {
      newState = applyMove(newState, m);
    }

    set({
      cubeState: newState,
      scrambleHistory: scramble,
      animationQueue: [],
      isAnimating: false,
      statusText: 'Scrambled'
    });
  },

  solveCubeAction: () => {
    const { scrambleHistory, isAnimating, selectedColor } = get();
    if (isAnimating || scrambleHistory.length === 0) return;

    const solution = solveCube(scrambleHistory);

    set({
      animationQueue: solution,
      scrambleHistory: [], // Clear history as we solve it
      statusText: `Solving ${selectedColor} face...`
    });
  },

  setSelectedColor: (c: Color) => set({ selectedColor: c }),

  enqueueMove: (m: Move) => set(state => ({ animationQueue: [...state.animationQueue, m] })),

  dequeueMove: () => {
    const { animationQueue } = get();
    if (animationQueue.length === 0) return undefined;

    const move = animationQueue[0];
    set(state => ({ animationQueue: state.animationQueue.slice(1) }));
    return move;
  },

  applyMoveToState: (m: Move) => set(state => ({ cubeState: applyMove(state.cubeState, m) })),

  setIsAnimating: (animating: boolean) => set({ isAnimating: animating }),

  setStatusText: (text: string) => set({ statusText: text }),
}));
