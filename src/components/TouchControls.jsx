import { DIRECTION_MAP } from '../utils/constants'

export default function TouchControls({ onDirectionChange }) {
  const handleClick = (direction) => {
    onDirectionChange(DIRECTION_MAP[direction])
  }

  return (
    <div className="mt-3 w-full md:block hidden">
      <div className="grid gap-2.5 md:gap-2 justify-center max-w-[220px] md:max-w-[200px] mx-auto"
        style={{
          gridTemplateAreas: `
            ". up ."
            "left down right"
          `
        }}>
        <button
          onClick={() => handleClick('up')}
          className="w-16 h-16 md:w-14 md:h-14 rounded-xl md:rounded-lg text-2xl md:text-xl bg-gradient-to-br from-game-accent/20 to-[#00ccff]/20 border-2 border-game-accent text-game-accent cursor-pointer transition-all duration-200 shadow-glow-accent active:scale-95 active:shadow-[0_2px_8px_rgba(0,255,136,0.4)]"
          style={{ gridArea: 'up' }}
        >
          ↑
        </button>
        <button
          onClick={() => handleClick('left')}
          className="w-16 h-16 md:w-14 md:h-14 rounded-xl md:rounded-lg text-2xl md:text-xl bg-gradient-to-br from-game-accent/20 to-[#00ccff]/20 border-2 border-game-accent text-game-accent cursor-pointer transition-all duration-200 shadow-glow-accent active:scale-95 active:shadow-[0_2px_8px_rgba(0,255,136,0.4)]"
          style={{ gridArea: 'left' }}
        >
          ←
        </button>
        <button
          onClick={() => handleClick('down')}
          className="w-16 h-16 md:w-14 md:h-14 rounded-xl md:rounded-lg text-2xl md:text-xl bg-gradient-to-br from-game-accent/20 to-[#00ccff]/20 border-2 border-game-accent text-game-accent cursor-pointer transition-all duration-200 shadow-glow-accent active:scale-95 active:shadow-[0_2px_8px_rgba(0,255,136,0.4)]"
          style={{ gridArea: 'down' }}
        >
          ↓
        </button>
        <button
          onClick={() => handleClick('right')}
          className="w-16 h-16 md:w-14 md:h-14 rounded-xl md:rounded-lg text-2xl md:text-xl bg-gradient-to-br from-game-accent/20 to-[#00ccff]/20 border-2 border-game-accent text-game-accent cursor-pointer transition-all duration-200 shadow-glow-accent active:scale-95 active:shadow-[0_2px_8px_rgba(0,255,136,0.4)]"
          style={{ gridArea: 'right' }}
        >
          →
        </button>
      </div>
    </div>
  )
}
