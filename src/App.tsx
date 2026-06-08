import { useEffect } from 'react';
import { RubiksScene } from './components/RubiksScene';
import { GameUI } from './components/GameUI';
import { useGameStore } from './store/gameStore';
import './index.css';

function App() {
  const resetCube = useGameStore(state => state.resetCube);

  // Initialize cube on mount
  useEffect(() => {
    resetCube();
  }, [resetCube]);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: 'black' }}>
      <RubiksScene />
      <GameUI />
    </div>
  );
}

export default App;
