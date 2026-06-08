import React from 'react';
import { useGameStore } from '../store/gameStore';
import type { Color } from '../types/rubiks';

export const GameUI: React.FC = () => {
  const {
    selectedColor,
    setSelectedColor,
    solveCubeAction,
    resetCube,
    isAnimating,
    statusText
  } = useGameStore();

  const colors: Color[] = ['white', 'yellow', 'red', 'orange', 'blue', 'green'];

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '20px',
      boxSizing: 'border-box',
      fontFamily: 'sans-serif',
      color: '#ffffff'
    }}>
      {/* Top Header */}
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px', letterSpacing: '2px', textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
          Robotic Rubik's Solver
        </h1>
        {statusText && (
          <p style={{ margin: '10px 0 0 0', fontSize: '14px', color: '#aaaaaa' }}>
            {statusText}
          </p>
        )}
      </div>

      {/* Bottom Controls */}
      <div style={{
        alignSelf: 'center',
        background: 'rgba(20, 20, 20, 0.8)',
        padding: '20px',
        borderRadius: '12px',
        pointerEvents: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        border: '1px solid #333',
        boxShadow: '0 0 20px rgba(0,0,0,0.8)'
      }}>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>Target Color:</span>
          <div style={{ display: 'flex', gap: '5px' }}>
            {colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                disabled={isAnimating}
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  border: selectedColor === color ? '2px solid white' : '2px solid transparent',
                  background: color === 'white' ? '#fff' :
                              color === 'yellow' ? '#ffd500' :
                              color === 'red' ? '#b71234' :
                              color === 'orange' ? '#ff5800' :
                              color === 'blue' ? '#0046ad' : '#009b48',
                  cursor: isAnimating ? 'not-allowed' : 'pointer',
                  opacity: isAnimating ? 0.5 : 1
                }}
                title={color}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={resetCube}
            disabled={isAnimating}
            style={{
              flex: 1,
              padding: '10px',
              background: 'transparent',
              color: '#fff',
              border: '1px solid #555',
              borderRadius: '6px',
              cursor: isAnimating ? 'not-allowed' : 'pointer',
              opacity: isAnimating ? 0.5 : 1,
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#333'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            Reset
          </button>
          <button
            onClick={solveCubeAction}
            disabled={isAnimating}
            style={{
              flex: 1,
              padding: '10px',
              background: '#0046ad',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: isAnimating ? 'not-allowed' : 'pointer',
              opacity: isAnimating ? 0.5 : 1,
              fontWeight: 'bold',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#005CE6'}
            onMouseOut={(e) => e.currentTarget.style.background = '#0046ad'}
          >
            Solve
          </button>
        </div>

      </div>
    </div>
  );
};
