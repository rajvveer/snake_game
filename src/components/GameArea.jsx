import { useRef, useEffect, useState } from 'react'
import { drawCell, drawParticles } from '../utils/gameHelpers'
import { POWER_UP_TYPES } from '../utils/constants'

export default function GameArea({ 
  gameState, 
  gridSize, 
  speed,
  onCanvasClick 
}) {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const lastTimeRef = useRef(0)
  const tickAccRef = useRef(0)

  // Touch swipe state
  const [touchStart, setTouchStart] = useState({ x: 0, y: 0 })
  const [touchEnd, setTouchEnd] = useState({ x: 0, y: 0 })

  const {
    score,
    combo,
    running,
    paused,
    statusMessage,
    snakeRef,
    foodRef,
    powerUpsRef,
    particlesRef,
    speedBoostRef,
    hasShieldRef,
    gameTick,
    changeDirection,
  } = gameState

  // Minimum swipe distance (in pixels)
  const minSwipeDistance = 50

  // Handle touch start
  const handleTouchStart = (e) => {
    setTouchEnd({ x: 0, y: 0 })
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    })
  }

  // Handle touch move
  const handleTouchMove = (e) => {
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    })
  }

  // Handle touch end
  const handleTouchEnd = () => {
    if (!touchStart.x || !touchStart.y || !touchEnd.x || !touchEnd.y) return

    const distanceX = touchStart.x - touchEnd.x
    const distanceY = touchStart.y - touchEnd.y
    const isHorizontalSwipe = Math.abs(distanceX) > Math.abs(distanceY)

    if (isHorizontalSwipe) {
      if (Math.abs(distanceX) > minSwipeDistance) {
        if (distanceX > 0) {
          changeDirection({ x: -1, y: 0 })
        } else {
          changeDirection({ x: 1, y: 0 })
        }
      }
    } else {
      if (Math.abs(distanceY) > minSwipeDistance) {
        if (distanceY > 0) {
          changeDirection({ x: 0, y: -1 })
        } else {
          changeDirection({ x: 0, y: 1 })
        }
      }
    }
  }

  // Resize canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resizeCanvas = () => {
      const container = canvas.parentElement
      const size = Math.min(container.clientWidth, 600)
      const dpr = window.devicePixelRatio || 1

      canvas.width = size * dpr
      canvas.height = size * dpr

      const ctx = canvas.getContext('2d')
      ctx.scale(dpr, dpr)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [gridSize])

  // Draw game
  const draw = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const canvasDisplaySize = canvas.width / (window.devicePixelRatio || 1)
    const cellSize = canvasDisplaySize / gridSize

    // Background
    const gradient = ctx.createRadialGradient(
      canvasDisplaySize / 2, canvasDisplaySize / 2, 0,
      canvasDisplaySize / 2, canvasDisplaySize / 2, canvasDisplaySize / 2
    )
    gradient.addColorStop(0, '#041426')
    gradient.addColorStop(1, '#020a15')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvasDisplaySize, canvasDisplaySize)

    // Grid
    ctx.strokeStyle = 'rgba(0, 255, 136, 0.03)'
    ctx.lineWidth = 1
    for (let i = 0; i <= gridSize; i++) {
      const p = i * cellSize
      ctx.beginPath()
      ctx.moveTo(p, 0)
      ctx.lineTo(p, canvasDisplaySize)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, p)
      ctx.lineTo(canvasDisplaySize, p)
      ctx.stroke()
    }

    // Food
    ctx.shadowBlur = 20
    ctx.shadowColor = '#ef4444'
    drawCell(ctx, foodRef.current.x, foodRef.current.y, cellSize, '#ef4444', '🍎')
    ctx.shadowBlur = 0

    // Power-ups
    powerUpsRef.current.forEach((pu) => {
      const pulse = Math.sin(Date.now() / 200) * 0.3 + 0.7
      ctx.shadowBlur = 25 * pulse
      ctx.shadowColor = POWER_UP_TYPES[pu.type].color
      drawCell(ctx, pu.x, pu.y, cellSize, POWER_UP_TYPES[pu.type].color, POWER_UP_TYPES[pu.type].emoji)
    })
    ctx.shadowBlur = 0

    // Snake
    for (let i = 0; i < snakeRef.current.length; i++) {
      const s = snakeRef.current[i]
      const factor = 1 - (i / snakeRef.current.length) * 0.5
      const isHead = i === 0

      if (hasShieldRef.current && isHead) {
        ctx.shadowBlur = 30
        ctx.shadowColor = '#3b82f6'
      } else {
        ctx.shadowBlur = 15 * factor
        ctx.shadowColor = 'rgba(0, 255, 136, 0.6)'
      }

      const green = Math.floor(255 * factor)
      const color = hasShieldRef.current && isHead
        ? `rgba(59, 130, 246, ${0.8 * factor + 0.2})`
        : `rgba(0, ${green}, 136, ${0.8 * factor + 0.2})`

      drawCell(ctx, s.x, s.y, cellSize, color, isHead ? '🐍' : null)
    }
    ctx.shadowBlur = 0

    // Particles
    drawParticles(ctx, particlesRef.current)

    // Game over overlay
    if (!running && snakeRef.current.length > 0) {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.85)'
      ctx.fillRect(0, 0, canvasDisplaySize, canvasDisplaySize)

      ctx.fillStyle = '#00ff88'
      ctx.font = 'bold 32px Orbitron'
      ctx.textAlign = 'center'
      ctx.shadowBlur = 20
      ctx.shadowColor = '#00ff88'
      ctx.fillText('GAME OVER', canvasDisplaySize / 2, canvasDisplaySize / 2 - 40)

      ctx.fillStyle = '#e6eef8'
      ctx.font = '18px Orbitron'
      ctx.shadowBlur = 10
      ctx.fillText(`Final Score: ${score}`, canvasDisplaySize / 2, canvasDisplaySize / 2 + 10)
      ctx.fillText(`Level Reached: ${gameState.level}`, canvasDisplaySize / 2, canvasDisplaySize / 2 + 40)
      ctx.shadowBlur = 0
    }
  }

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const cellSize = (canvas.width / (window.devicePixelRatio || 1)) / gridSize

    const loop = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp
      const delta = timestamp - lastTimeRef.current
      lastTimeRef.current = timestamp

      if (running && !paused) {
        const effectiveSpeed = speed * speedBoostRef.current
        tickAccRef.current += delta / (1000 / effectiveSpeed)
        
        while (tickAccRef.current >= 1) {
          gameTick(cellSize)
          tickAccRef.current -= 1
        }
      }

      draw()
      animationRef.current = requestAnimationFrame(loop)
    }

    animationRef.current = requestAnimationFrame(loop)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [running, paused, speed, gridSize, gameTick])

  // Initial draw
  useEffect(() => {
    draw()
  }, [gridSize])

  return (
    <div className="bg-gradient-to-br from-[#0a1120] to-[#050d1a] rounded-2xl md:rounded-xl p-4 md:p-3 flex flex-col items-center shadow-inner border border-game-accent/10">
      <div className="flex items-center justify-between w-full mb-3 p-3 md:p-2.5 bg-gradient-to-r from-game-accent/10 to-transparent rounded-lg border-l-[3px] border-game-accent flex-wrap gap-2.5">
        <h1 className="text-2xl md:text-lg font-black bg-gradient-to-r from-game-accent to-[#00ccff] bg-clip-text text-transparent tracking-wider">
          ⚡ SNAKE PRO
        </h1>
        <div className="flex gap-4 md:gap-3 text-sm md:text-xs">
          <div className="flex flex-col items-center">
            <div className="text-xl md:text-base font-bold text-game-accent">{score}</div>
            <div className="text-[11px] md:text-[9px] text-game-muted uppercase tracking-wide">Score</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-xl md:text-base font-bold text-game-accent">{combo}x</div>
            <div className="text-[11px] md:text-[9px] text-game-muted uppercase tracking-wide">Combo</div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[600px] relative mx-auto">
        <canvas
          ref={canvasRef}
          onClick={onCanvasClick}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="w-full h-auto aspect-square bg-[#030811] rounded-xl md:rounded-lg block shadow-[0_0_40px_rgba(0,255,136,0.15),inset_0_0_20px_rgba(0,0,0,0.8)] border-2 md:border border-game-accent/15 touch-none cursor-pointer"
        />
      </div>

      <div className="mt-3 md:mt-2.5 py-2.5 md:py-2 px-4 md:px-3 bg-gradient-to-r from-game-blue/10 to-game-purple/10 rounded-lg text-[13px] md:text-[11px] text-game-muted border border-game-blue/20 text-center w-full max-w-[600px]">
        {statusMessage}
      </div>

      <footer className="mt-3 md:mt-2.5 text-game-muted text-[11px] md:text-[10px] text-center opacity-60">
        Made with ❤️ • Use Arrow Keys / WASD / Swipe on Mobile
      </footer>
    </div>
  )
}
