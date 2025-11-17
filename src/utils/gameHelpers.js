export function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + width, y, x + width, y + height, radius)
  ctx.arcTo(x + width, y + height, x, y + height, radius)
  ctx.arcTo(x, y + height, x, y, radius)
  ctx.arcTo(x, y, x + width, y, radius)
  ctx.closePath()
}

export function drawCell(ctx, x, y, cellSize, color, emoji = null) {
  const px = x * cellSize
  const py = y * cellSize
  const pad = Math.max(1, Math.floor(cellSize * 0.1))

  ctx.fillStyle = color
  roundRect(ctx, px + pad, py + pad, cellSize - 2 * pad, cellSize - 2 * pad, Math.max(2, cellSize * 0.15))
  ctx.fill()

  if (emoji && cellSize > 12) {
    ctx.font = `${cellSize * 0.6}px Arial`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(emoji, px + cellSize / 2, py + cellSize / 2)
  }
}

export function createParticles(x, y, cellSize, color, count = 15) {
  const baseX = x * cellSize + cellSize / 2
  const baseY = y * cellSize + cellSize / 2
  const particles = []

  for (let i = 0; i < count; i++) {
    particles.push({
      x: baseX,
      y: baseY,
      vx: (Math.random() - 0.5) * 8,
      vy: (Math.random() - 0.5) * 8,
      life: 1,
      color: color,
    })
  }

  return particles
}

export function updateParticles(particles) {
  return particles.filter((p) => {
    p.x += p.vx
    p.y += p.vy
    p.vy += 0.2
    p.life -= 0.02
    return p.life > 0
  })
}

export function drawParticles(ctx, particles) {
  particles.forEach((p) => {
    ctx.fillStyle = p.color
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1
  })
}
