import  'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { RubiksCube } from './RubiksCube';
import { RoboticHand } from './RoboticHand';

export const RubiksScene: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000000' }}>
      <Canvas camera={{ position: [5, 4, 6], fov: 45 }}>
        {/* Dark scene background is handled by the div wrapper to be pure black */}
        <color attach="background" args={['#000000']} />

        {/* Subtle ambient light so blacks are dark but visible */}
        <ambientLight intensity={0.2} />

        {/* Main directional light for highlights */}
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />

        {/* The Cube */}
        <RubiksCube />

        {/* The Robotic Hand */}
        <RoboticHand />

        {/* Optional controls for player to look around */}
        <OrbitControls enablePan={false} enableZoom={true} minDistance={5} maxDistance={15} />
      </Canvas>
    </div>
  );
};
