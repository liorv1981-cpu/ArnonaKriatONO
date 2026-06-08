import React from 'react';
import type { CubeletState } from '../types/rubiks';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';

interface Props {
  cubelet: CubeletState;
}

const colorMap: Record<string, string> = {
  white: '#ffffff',
  yellow: '#ffd500',
  red: '#b71234',
  orange: '#ff5800',
  blue: '#0046ad',
  green: '#009b48',
  black: '#1a1a1a', // inner faces
};

export const Cubelet: React.FC<Props> = ({ cubelet }) => {
  const { stickers } = cubelet;

  // Materials for each face of the box. Three.js BoxGeometry uses this order:
  // right, left, top, bottom, front, back
  const materials = React.useMemo(() => [
    new THREE.MeshStandardMaterial({ color: colorMap[stickers.R], roughness: 0.1 }),
    new THREE.MeshStandardMaterial({ color: colorMap[stickers.L], roughness: 0.1 }),
    new THREE.MeshStandardMaterial({ color: colorMap[stickers.U], roughness: 0.1 }),
    new THREE.MeshStandardMaterial({ color: colorMap[stickers.D], roughness: 0.1 }),
    new THREE.MeshStandardMaterial({ color: colorMap[stickers.F], roughness: 0.1 }),
    new THREE.MeshStandardMaterial({ color: colorMap[stickers.B], roughness: 0.1 }),
  ], [stickers]);

  return (
    <RoundedBox
      args={[0.96, 0.96, 0.96]} // Slightly smaller than 1 to leave a gap
      radius={0.05}
      smoothness={4}
      material={materials}
    >
      {/* Underlying dark base to simulate plastic gaps */}
      <mesh>
        <boxGeometry args={[0.94, 0.94, 0.94]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
    </RoundedBox>
  );
};
