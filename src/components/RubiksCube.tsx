import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { useGameStore } from '../store/gameStore';
import { Cubelet } from './Cubelet';


export const RubiksCube: React.FC = () => {
  const cubeState = useGameStore(state => state.cubeState);
  const dequeueMove = useGameStore(state => state.dequeueMove);
  const applyMoveToState = useGameStore(state => state.applyMoveToState);
  const isAnimating = useGameStore(state => state.isAnimating);
  const setIsAnimating = useGameStore(state => state.setIsAnimating);
  const setStatusText = useGameStore(state => state.setStatusText);

  const groupRef = useRef<Group>(null);
  const animatingGroupRef = useRef<Group>(null);
  const nonAnimatingGroupRef = useRef<Group>(null);

  const [currentMove, setCurrentMove] = useState<string | null>(null);
  const [animProgress, setAnimProgress] = useState(0);

  // Define animation parameters
  const animDuration = 0.3; // seconds

  useFrame((_, delta) => {
    if (!isAnimating && useGameStore.getState().animationQueue.length > 0) {
      // Start next animation
      const nextMove = dequeueMove();
      if (nextMove) {
        setIsAnimating(true);
        setCurrentMove(nextMove);
        setAnimProgress(0);
        setStatusText(`Animating move...`);
      }
    }

    if (isAnimating && currentMove) {
      setAnimProgress(p => {
        const newProgress = p + delta / animDuration;
        if (newProgress >= 1) {
          // Animation finished

          // Apply to state exactly
          applyMoveToState(currentMove as any);

          setIsAnimating(false);
          setCurrentMove(null);

          if (useGameStore.getState().animationQueue.length === 0) {
            setStatusText(useGameStore.getState().scrambleHistory.length === 0 ? 'Solved' : 'Ready');
          }

          return 0; // reset
        }
        return newProgress;
      });
    }
  });

  // Calculate rotation if animating
  let rotX = 0;
  let rotY = 0;
  let rotZ = 0;

  if (isAnimating && currentMove && animatingGroupRef.current) {
    const face = currentMove[0];
    const isPrime = currentMove.includes("'");
    const isDouble = currentMove.includes("2");

    const targetAngle = isDouble ? Math.PI : (Math.PI / 2);
    const sign = isPrime ? 1 : -1; // Standard rubik's cube rotation direction

    // Easing (easeInOutSine)
    const t = animProgress;
    const easedProgress = -(Math.cos(Math.PI * t) - 1) / 2;
    const currentAngle = targetAngle * sign * easedProgress;

    if (face === 'R' || face === 'L') {
      rotX = currentAngle;
      // Adjust sign for L face
      if (face === 'L') rotX = -currentAngle;
    } else if (face === 'U' || face === 'D') {
      rotY = currentAngle;
      if (face === 'D') rotY = -currentAngle;
    } else if (face === 'F' || face === 'B') {
      rotZ = currentAngle;
      if (face === 'B') rotZ = -currentAngle;
    }
  }

  return (
    <group ref={groupRef}>
      {/* We need two groups: one for animating pieces, one for static pieces */}
      <group
        ref={animatingGroupRef}
        rotation={[rotX, rotY, rotZ]}
      >
        {cubeState.map(cubelet => {
          // Check if this cubelet is part of the animating face
          let isAnimatingPiece = false;
          if (isAnimating && currentMove) {
            const face = currentMove[0];
            if (face === 'R' && cubelet.x === 1) isAnimatingPiece = true;
            if (face === 'L' && cubelet.x === -1) isAnimatingPiece = true;
            if (face === 'U' && cubelet.y === 1) isAnimatingPiece = true;
            if (face === 'D' && cubelet.y === -1) isAnimatingPiece = true;
            if (face === 'F' && cubelet.z === 1) isAnimatingPiece = true;
            if (face === 'B' && cubelet.z === -1) isAnimatingPiece = true;
          }

          if (!isAnimatingPiece) return null;

          return (
            <group key={cubelet.id} position={[cubelet.x, cubelet.y, cubelet.z]}>
              <Cubelet cubelet={cubelet} />
            </group>
          );
        })}
      </group>

      <group ref={nonAnimatingGroupRef}>
        {cubeState.map(cubelet => {
          let isAnimatingPiece = false;
          if (isAnimating && currentMove) {
            const face = currentMove[0];
            if (face === 'R' && cubelet.x === 1) isAnimatingPiece = true;
            if (face === 'L' && cubelet.x === -1) isAnimatingPiece = true;
            if (face === 'U' && cubelet.y === 1) isAnimatingPiece = true;
            if (face === 'D' && cubelet.y === -1) isAnimatingPiece = true;
            if (face === 'F' && cubelet.z === 1) isAnimatingPiece = true;
            if (face === 'B' && cubelet.z === -1) isAnimatingPiece = true;
          }

          if (isAnimatingPiece) return null;

          return (
            <group key={cubelet.id} position={[cubelet.x, cubelet.y, cubelet.z]}>
              <Cubelet cubelet={cubelet} />
            </group>
          );
        })}
      </group>
    </group>
  );
};
