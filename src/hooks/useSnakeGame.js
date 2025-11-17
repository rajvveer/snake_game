import { useState, useEffect, useRef, useCallback } from 'react'
import { POWER_UP_TYPES } from '../utils/constants'
import { createParticles, updateParticles } from '../utils/gameHelpers'

export default function useSnakeGame(gridSize, speed) {
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [level, setLevel] = useState(1)
  const [running, setRunning] = useState(false)
  const [paused, setPaused] = useState(false)
  const [gameMode, setGameMode] = useState('classic')
  const [statusMessage, setStatusMessage] = useState('🎮 Press START to begin • Arrow keys, WASD, or Swipe to move')
  const [activePowerUpEffects, setActivePowerUpEffects] = useState([])

  const snakeRef = useRef([])
  const dirRef = useRef({ x: 1, y: 0 })
  const foodRef = useRef({ x: 0, y: 0 })
  const powerUpsRef = useRef([])
  const particlesRef = useRef([])
  const comboTimerRef = useRef(0)
  const speedBoostRef = useRef(1)
  const scoreMultiplierRef = useRef(1)
  const hasShieldRef = useRef(false)

  // Initialize game
  const initGame = useCallback(() => {
    const mid = Math.floor(gridSize / 2)
    snakeRef.current = [
      { x: mid, y: mid },
      { x: mid - 1, y: mid },
      { x: mid - 2, y: mid },
    ]
    dirRef.current = { x: 1, y: 0 }
    powerUpsRef.current = []
    particlesRef.current = []
    comboTimerRef.current = 0
    speedBoostRef.current = 1
    scoreMultiplierRef.current = 1
    hasShieldRef.current = false
    
    setScore(0)
    setCombo(0)
    setLevel(1)
    setActivePowerUpEffects([])
    
    placeFood()
  }, [gridSize])

  // Load high score
  useEffect(() => {
    const saved = localStorage.getItem('snake_high_pro')
    if (saved) setHighScore(parseInt(saved))
  }, [])

  // Place food
  const placeFood = useCallback(() => {
    let tries = 0
    while (tries < 2000) {
      const fx = Math.floor(Math.random() * gridSize)
      const fy = Math.floor(Math.random() * gridSize)
      if (
        !snakeRef.current.some((s) => s.x === fx && s.y === fy) &&
        !powerUpsRef.current.some((p) => p.x === fx && p.y === fy)
      ) {
        foodRef.current = { x: fx, y: fy }
        return
      }
      tries++
    }
  }, [gridSize])

  // Spawn power-up
  const spawnPowerUp = useCallback(() => {
    if (powerUpsRef.current.length >= 2) return
    if (Math.random() > 0.3) return

    const types = Object.keys(POWER_UP_TYPES)
    const type = types[Math.floor(Math.random() * types.length)]

    let tries = 0
    while (tries < 100) {
      const px = Math.floor(Math.random() * gridSize)
      const py = Math.floor(Math.random() * gridSize)
      if (
        !snakeRef.current.some((s) => s.x === px && s.y === py) &&
        (foodRef.current.x !== px || foodRef.current.y !== py) &&
        !powerUpsRef.current.some((p) => p.x === px && p.y === py)
      ) {
        powerUpsRef.current.push({
          x: px,
          y: py,
          type: type,
          lifetime: 300,
        })
        return
      }
      tries++
    }
  }, [gridSize])

  // Activate power-up
  const activatePowerUp = useCallback((type, cellSize) => {
    setScore((prev) => prev + 25)

    switch (type) {
      case 'SPEED':
        speedBoostRef.current = 1.5
        setActivePowerUpEffects((prev) => [...prev, { type: 'SPEED', duration: 600 }])
        setStatusMessage('⚡ Speed Boost Activated!')
        break
      case 'MULTIPLIER':
        scoreMultiplierRef.current = 2
        setActivePowerUpEffects((prev) => [...prev, { type: 'MULTIPLIER', duration: 600 }])
        setStatusMessage('✨ 2x Score Multiplier Active!')
        break
      case 'SHIELD':
        hasShieldRef.current = true
        setActivePowerUpEffects((prev) => [...prev, { type: 'SHIELD', duration: 300 }])
        setStatusMessage('🛡️ Shield Activated!')
        break
      case 'BONUS':
        setScore((prev) => prev + 50)
        setStatusMessage('💰 +50 Bonus Points!')
        break
    }

    setTimeout(() => {
      if (running && !paused) {
        setStatusMessage(`🎮 Level ${level} • Combo: ${combo}x`)
      }
    }, 2000)
  }, [running, paused, level, combo])

  // Deactivate power-up
  const deactivatePowerUp = useCallback((type) => {
    switch (type) {
      case 'SPEED':
        speedBoostRef.current = 1
        break
      case 'MULTIPLIER':
        scoreMultiplierRef.current = 1
        break
      case 'SHIELD':
        hasShieldRef.current = false
        break
    }
  }, [])

  // End game
  const endGame = useCallback(() => {
    setRunning(false)
    setPaused(false)
    
    if (score > highScore) {
      setHighScore(score)
      localStorage.setItem('snake_high_pro', String(score))
      setStatusMessage('🏆 NEW HIGH SCORE! Press Start to play again')
    } else {
      setStatusMessage('💀 Game Over! Press Start to try again')
    }
  }, [score, highScore])

  // Game tick
  const gameTick = useCallback((cellSize) => {
    const head = { ...snakeRef.current[0] }
    head.x += dirRef.current.x
    head.y += dirRef.current.y

    // Portal mode
    if (gameMode === 'portal') {
      if (head.x < 0) head.x = gridSize - 1
      if (head.x >= gridSize) head.x = 0
      if (head.y < 0) head.y = gridSize - 1
      if (head.y >= gridSize) head.y = 0
    } else {
      // Wall collision
      if (head.x < 0 || head.y < 0 || head.x >= gridSize || head.y >= gridSize) {
        if (!hasShieldRef.current) {
          endGame()
          return
        }
        head.x = snakeRef.current[0].x
        head.y = snakeRef.current[0].y
      }
    }

    // Self collision
    if (snakeRef.current.some((s) => s.x === head.x && s.y === head.y)) {
      if (!hasShieldRef.current) {
        endGame()
        return
      }
    }

    snakeRef.current.unshift(head)

    // Food collision
    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      const points = Math.floor(10 * scoreMultiplierRef.current)
      setScore((prev) => prev + points + combo * 5)
      setCombo((prev) => prev + 1)
      comboTimerRef.current = 180
      
      particlesRef.current.push(...createParticles(foodRef.current.x, foodRef.current.y, cellSize, '#ef4444', 20))
      placeFood()
      spawnPowerUp()

      const newLevel = Math.floor((score + points) / 100) + 1
      if (newLevel > level) {
        setLevel(newLevel)
        setStatusMessage(`🎉 Level ${newLevel} Reached!`)
        setTimeout(() => {
          if (running && !paused) {
            setStatusMessage(`🎮 Level ${newLevel} • Combo: ${combo}x • Keep going!`)
          }
        }, 2000)
      }
    } else {
      snakeRef.current.pop()
    }

    // Power-up collision
    for (let i = powerUpsRef.current.length - 1; i >= 0; i--) {
      const pu = powerUpsRef.current[i]
      if (head.x === pu.x && head.y === pu.y) {
        activatePowerUp(pu.type, cellSize)
        particlesRef.current.push(...createParticles(pu.x, pu.y, cellSize, POWER_UP_TYPES[pu.type].color, 25))
        powerUpsRef.current.splice(i, 1)
      } else {
        pu.lifetime--
        if (pu.lifetime <= 0) {
          powerUpsRef.current.splice(i, 1)
        }
      }
    }

    // Update combo timer
    if (comboTimerRef.current > 0) {
      comboTimerRef.current--
      if (comboTimerRef.current === 0) {
        setCombo(0)
      }
    }

    // Update power-up effects
    setActivePowerUpEffects((effects) => {
      return effects.filter((eff) => {
        if (eff.duration <= 1) {
          deactivatePowerUp(eff.type)
          return false
        }
        eff.duration--
        return true
      })
    })

    // Update particles
    particlesRef.current = updateParticles(particlesRef.current)
  }, [gridSize, gameMode, combo, score, level, running, paused, endGame, placeFood, spawnPowerUp, activatePowerUp, deactivatePowerUp])

  // Change direction
  const changeDirection = useCallback((newDir) => {
    if (snakeRef.current.length > 1 && newDir.x === -dirRef.current.x && newDir.y === -dirRef.current.y) {
      return
    }
    dirRef.current = newDir
  }, [])

  // Start game
  const startGame = useCallback(() => {
    initGame()
    setRunning(true)
    setPaused(false)
    setStatusMessage('🎮 Game Started! Collect food and power-ups!')
  }, [initGame])

  // Toggle pause
  const togglePause = useCallback(() => {
    if (!running) return
    setPaused((prev) => !prev)
    setStatusMessage((prev) => (paused ? `🎮 Level ${level}` : '⏸️ Paused - Press to resume'))
  }, [running, paused, level])

  // Reset high score
  const resetHighScore = useCallback(() => {
    localStorage.removeItem('snake_high_pro')
    setHighScore(0)
    setStatusMessage('🔄 High score reset!')
    setTimeout(() => {
      setStatusMessage(running && !paused ? `🎮 Level ${level}` : '🎮 Press START to begin')
    }, 2000)
  }, [running, paused, level])

  // Change game mode
  const changeGameMode = useCallback((mode) => {
    setGameMode(mode)
    setStatusMessage(
      mode === 'portal'
        ? '🌀 Portal Mode: Walls teleport you to the other side!'
        : '🎮 Classic Mode: Avoid the walls!'
    )
    setTimeout(() => {
      if (!running) setStatusMessage('🎮 Press START to begin')
    }, 3000)
  }, [running])

  return {
    score,
    highScore,
    combo,
    level,
    running,
    paused,
    gameMode,
    statusMessage,
    activePowerUpEffects,
    snakeRef,
    dirRef,
    foodRef,
    powerUpsRef,
    particlesRef,
    speedBoostRef,
    hasShieldRef,
    snakeLength: snakeRef.current.length,
    gameTick,
    changeDirection,
    startGame,
    togglePause,
    resetHighScore,
    changeGameMode,
    initGame,
  }
}
