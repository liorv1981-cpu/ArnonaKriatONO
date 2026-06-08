import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import * as THREE from 'three';

export const RoboticHand: React.FC = () => {
  const isAnimating = useGameStore(state => state.isAnimating);
  const handRef = useRef<THREE.Group>(null);
  const targetPos = useRef(new THREE.Vector3(0, -3, 0)); // Idle position below the cube
  const targetRot = useRef(new THREE.Euler(0, 0, 0));

  useFrame((_, delta) => {
    if (isAnimating) {
      // Very simplistic: just move the hand closer to the cube when animating
      targetPos.current.set(0, -1.5, 2);
      targetRot.current.set(Math.PI / 4, 0, 0);
    } else {
      // Move hand away/idle
      targetPos.current.set(0, -3, 2);
      targetRot.current.set(0, 0, 0);
    }

    if (handRef.current) {
      handRef.current.position.lerp(targetPos.current, 5 * delta);

      const currentRot = handRef.current.rotation;
      currentRot.x = THREE.MathUtils.lerp(currentRot.x, targetRot.current.x, 5 * delta);
      currentRot.y = THREE.MathUtils.lerp(currentRot.y, targetRot.current.y, 5 * delta);
      currentRot.z = THREE.MathUtils.lerp(currentRot.z, targetRot.current.z, 5 * delta);
    }
  });

  return (
    <group ref={handRef} position={[0, -3, 0]}>
      {/* Palm */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 0.5, 1]} />
        <meshStandardMaterial color="#444444" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Finger 1 */}
      <mesh position={[-0.4, 0.5, 0.4]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8]} />
        <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Finger 2 */}
      <mesh position={[0, 0.5, 0.4]}>
        <cylinderGeometry args={[0.08, 0.08, 0.9]} />
        <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Finger 3 */}
      <mesh position={[0.4, 0.5, 0.4]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8]} />
        <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Thumb */}
      <mesh position={[-0.6, 0.3, -0.2]} rotation={[0, 0, Math.PI / 4]}>
        <cylinderGeometry args={[0.1, 0.1, 0.7]} />
        <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
};
