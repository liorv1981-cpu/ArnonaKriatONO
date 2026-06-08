export type Color = 'white' | 'yellow' | 'red' | 'orange' | 'blue' | 'green' | 'black';

export type Face = 'U' | 'D' | 'L' | 'R' | 'F' | 'B';

export type Move =
  | 'U' | "U'" | 'U2'
  | 'D' | "D'" | 'D2'
  | 'L' | "L'" | 'L2'
  | 'R' | "R'" | 'R2'
  | 'F' | "F'" | 'F2'
  | 'B' | "B'" | 'B2';

// We represent colors on the 6 standard faces (U, D, L, R, F, B) for a given cubelet.
export interface CubeletStickers {
  U: Color;
  D: Color;
  L: Color;
  R: Color;
  F: Color;
  B: Color;
}

export interface CubeletState {
  id: number;
  x: number; // -1, 0, 1
  y: number; // -1, 0, 1
  z: number; // -1, 0, 1
  stickers: CubeletStickers;
}

export type CubeState = CubeletState[];
