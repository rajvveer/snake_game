import { useState, useEffect, useCallback } from 'react'
import useSnakeGame from '../hooks/useSnakeGame'
import GameArea from './GameArea'
import ControlPanel from './ControlPanel'
import TouchControls from './TouchControls'
import { KEY_MAP } from '../utils/constants'

export default function SnakeGame() {
  const [gridSize, setGridSize] = useState(30)
  const [speed, setSpeed] = useState(10)

  const gameState = useSnakeGame(gridSize, speed)

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === ' ') {
        gameState.togglePause()
        e.preventDefault()
        return
      }

      if (KEY_MAP[e.key]) {
        gameState.changeDirection(KEY_MAP[e.key])
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameState])

  const handleGridSizeChange = useCallback((val) => {
    setGridSize(val)
    if (!gameState.running) {
      gameState.initGame()
    }
  }, [gameState])

  const handleSpeedChange = useCallback((val) => {
    setSpeed(val)
  }, [])

  return (
    <div className="w-full max-w-[1200px] bg-gradient-to-br from-[#0f1729cc] to-[#0d1428cc] backdrop-blur-xl rounded-3xl md:rounded-2xl p-5 md:p-4 shadow-[0_0_60px_rgba(0,255,136,0.1),0_20px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] border border-game-accent/10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5 md:gap-4 relative z-10">
      <GameArea 
        gameState={gameState} 
        gridSize={gridSize} 
        speed={speed}
        onCanvasClick={gameState.togglePause}
      />
      
      <ControlPanel
        gameState={gameState}
        controls={{
          onStart: gameState.startGame,
          onPause: gameState.togglePause,
          onResetHighScore: gameState.resetHighScore,
          onGameModeChange: gameState.changeGameMode,
          onGridSizeChange: handleGridSizeChange,
          onSpeedChange: handleSpeedChange,
        }}
      />

      <div className="lg:col-span-2">
        <TouchControls onDirectionChange={gameState.changeDirection} />
      </div>
    </div>
  )
}
