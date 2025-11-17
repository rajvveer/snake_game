import { useState } from 'react'
import { POWER_UP_TYPES } from '../utils/constants'

export default function ControlPanel({ gameState, controls }) {
  const [gridSize, setGridSize] = useState(30)
  const [speed, setSpeed] = useState(10)

  const {
    score,
    highScore,
    level,
    paused,
    activePowerUpEffects,
    snakeLength,
  } = gameState

  const {
    onStart,
    onPause,
    onResetHighScore,
    onGameModeChange,
    onGridSizeChange,
    onSpeedChange,
  } = controls

  const getSpeedLabel = (val) => {
    if (val <= 8) return 'Slow'
    if (val <= 14) return 'Medium'
    return 'Fast'
  }

  const handleGridSizeChange = (e) => {
    const val = parseInt(e.target.value)
    setGridSize(val)
    onGridSizeChange(val)
  }

  const handleSpeedChange = (e) => {
    const val = parseInt(e.target.value)
    setSpeed(val)
    onSpeedChange(val)
  }

  return (
    <div className="bg-gradient-to-br from-game-panel/80 to-[#0a1120]/60 p-5 md:p-4 rounded-2xl md:rounded-xl text-game-muted border border-game-accent/10 shadow-xl">
      <h2 className="m-0 mb-4 md:mb-3 text-white text-lg md:text-base font-bold uppercase tracking-widest border-b-2 border-game-accent pb-2">
        ⚙️ Control Panel
      </h2>

      <div className="grid grid-cols-2 gap-3 md:gap-2.5 mb-4 md:mb-3">
        <div className="bg-gradient-to-br from-game-accent/5 to-[#00ccff]/5 p-3 md:p-2.5 rounded-xl md:rounded-lg border border-game-accent/15 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-accent hover:border-game-accent">
          <small className="block text-[10px] md:text-[9px] uppercase tracking-wide mb-1.5 md:mb-1">Score</small>
          <strong className="block text-2xl md:text-xl font-black bg-gradient-to-r from-game-accent to-[#00ccff] bg-clip-text text-transparent">
            {score}
          </strong>
        </div>
        <div className="bg-gradient-to-br from-game-accent/5 to-[#00ccff]/5 p-3 md:p-2.5 rounded-xl md:rounded-lg border border-game-accent/15 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-accent hover:border-game-accent">
          <small className="block text-[10px] md:text-[9px] uppercase tracking-wide mb-1.5 md:mb-1">High Score</small>
          <strong className="block text-2xl md:text-xl font-black bg-gradient-to-r from-game-accent to-[#00ccff] bg-clip-text text-transparent">
            {highScore}
          </strong>
        </div>
        <div className="bg-gradient-to-br from-game-accent/5 to-[#00ccff]/5 p-3 md:p-2.5 rounded-xl md:rounded-lg border border-game-accent/15 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-accent hover:border-game-accent">
          <small className="block text-[10px] md:text-[9px] uppercase tracking-wide mb-1.5 md:mb-1">Length</small>
          <strong className="block text-2xl md:text-xl font-black bg-gradient-to-r from-game-accent to-[#00ccff] bg-clip-text text-transparent">
            {snakeLength}
          </strong>
        </div>
        <div className="bg-gradient-to-br from-game-accent/5 to-[#00ccff]/5 p-3 md:p-2.5 rounded-xl md:rounded-lg border border-game-accent/15 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-accent hover:border-game-accent">
          <small className="block text-[10px] md:text-[9px] uppercase tracking-wide mb-1.5 md:mb-1">Level</small>
          <strong className="block text-2xl md:text-xl font-black bg-gradient-to-r from-game-accent to-[#00ccff] bg-clip-text text-transparent">
            {level}
          </strong>
        </div>
      </div>

      <div className="bg-gradient-to-br from-game-purple/10 to-pink-500/10 p-3 md:p-2.5 rounded-lg mb-4 md:mb-3 border border-game-purple/20">
        <h3 className="text-xs md:text-[11px] text-game-purple mb-2 uppercase tracking-wide">⭐ Active Power-Ups</h3>
        <div className="text-game-muted text-[11px] md:text-[10px] text-center">
          {activePowerUpEffects.length === 0 ? (
            <span>None active</span>
          ) : (
            activePowerUpEffects.map((eff, idx) => {
              const remaining = Math.ceil(eff.duration / 60)
              return (
                <div key={idx} className="flex items-center justify-between py-1.5 md:py-1 border-b border-game-purple/10 last:border-b-0">
                  <span>
                    {POWER_UP_TYPES[eff.type].emoji} {POWER_UP_TYPES[eff.type].name}
                  </span>
                  <span>{remaining}s</span>
                </div>
              )
            })
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:gap-1.5 mb-4 md:mb-3">
        <button
          onClick={() => onGameModeChange('classic')}
          className="py-2.5 md:py-2 px-2.5 rounded-lg md:rounded border-2 border-game-accent/20 bg-game-accent/5 text-game-muted cursor-pointer transition-all duration-300 text-[11px] md:text-[10px] uppercase font-semibold hover:bg-game-accent hover:text-[#030811] hover:border-game-accent hover:shadow-glow-accent"
        >
          Classic
        </button>
        <button
          onClick={() => onGameModeChange('portal')}
          className="py-2.5 md:py-2 px-2.5 rounded-lg md:rounded border-2 border-game-accent/20 bg-game-accent/5 text-game-muted cursor-pointer transition-all duration-300 text-[11px] md:text-[10px] uppercase font-semibold hover:bg-game-accent hover:text-[#030811] hover:border-game-accent hover:shadow-glow-accent"
        >
          Portal
        </button>
      </div>

      <div className="mt-4 md:mt-3">
        <div className="mb-4 md:mb-3">
          <label className="block text-xs md:text-[11px] text-game-muted mb-2 md:mb-1.5 uppercase tracking-wide">
            Grid Size: <span>{gridSize}</span>
          </label>
          <input
            type="range"
            min="15"
            max="45"
            value={gridSize}
            onChange={handleGridSizeChange}
            className="w-full h-1.5 bg-gradient-to-r from-game-accent to-game-blue rounded-full outline-none appearance-none cursor-pointer"
          />
        </div>

        <div className="mb-4 md:mb-3">
          <label className="block text-xs md:text-[11px] text-game-muted mb-2 md:mb-1.5 uppercase tracking-wide">
            Speed: <span>{getSpeedLabel(speed)}</span>
          </label>
          <input
            type="range"
            min="4"
            max="20"
            value={speed}
            onChange={handleSpeedChange}
            className="w-full h-1.5 bg-gradient-to-r from-game-accent to-game-blue rounded-full outline-none appearance-none cursor-pointer"
          />
        </div>
      </div>

      <div className="flex gap-2.5 md:gap-2 flex-wrap mt-4 md:mt-3">
        <button
          onClick={onStart}
          className="flex-1 min-w-[120px] md:min-w-[100px] py-3 md:py-2.5 px-4 md:px-3 rounded-lg md:rounded-lg border-none font-orbitron text-[13px] md:text-[11px] font-bold uppercase tracking-wide cursor-pointer transition-all duration-300 relative overflow-hidden bg-gradient-to-br from-game-accent to-[#00cc88] text-[#030811] shadow-glow-accent hover:shadow-[0_6px_25px_rgba(0,255,136,0.3)] hover:-translate-y-0.5 active:scale-98 btn-ripple"
        >
          <span className="relative z-10">🚀 Start</span>
        </button>
        <button
          onClick={onPause}
          className="flex-1 min-w-[120px] md:min-w-[100px] py-3 md:py-2.5 px-4 md:px-3 rounded-lg md:rounded-lg border-none font-orbitron text-[13px] md:text-[11px] font-bold uppercase tracking-wide cursor-pointer transition-all duration-300 relative overflow-hidden bg-gradient-to-br from-game-blue to-blue-900 text-white shadow-glow-blue hover:shadow-[0_6px_25px_rgba(59,130,246,0.3)] hover:-translate-y-0.5 active:scale-98 btn-ripple"
        >
          <span className="relative z-10">{paused ? '▶️ Resume' : '⏸️ Pause'}</span>
        </button>
      </div>

      <div className="flex gap-2.5 md:gap-2 flex-wrap mt-2.5 md:mt-2">
        <button
          onClick={onResetHighScore}
          className="flex-1 min-w-[120px] md:min-w-[100px] py-3 md:py-2.5 px-4 md:px-3 rounded-lg md:rounded-lg border-none font-orbitron text-[13px] md:text-[11px] font-bold uppercase tracking-wide cursor-pointer transition-all duration-300 relative overflow-hidden bg-gradient-to-br from-game-danger to-red-700 text-white shadow-glow-danger hover:shadow-[0_6px_25px_rgba(239,68,68,0.3)] hover:-translate-y-0.5 active:scale-98 btn-ripple"
        >
          <span className="relative z-10">🔄 Reset High Score</span>
        </button>
      </div>

      <div className="mt-4 md:mt-3 p-3 md:p-2.5 bg-game-accent/5 rounded-lg border-l-[3px] border-game-accent">
        <h3 className="m-0 mb-2 md:mb-1.5 text-[13px] md:text-xs text-game-accent">🎯 Power-Ups</h3>
        <p className="m-0 text-game-muted text-[11px] md:text-[10px] leading-relaxed md:leading-normal">
          🟣 <strong>Speed Boost</strong> - Temporary speed increase<br />
          🟡 <strong>Score Multiplier</strong> - 2x points for 10 seconds<br />
          🔵 <strong>Shield</strong> - Invincibility for 5 seconds<br />
          🟠 <strong>Bonus Food</strong> - Worth 50 points
        </p>
      </div>
    </div>
  )
}
