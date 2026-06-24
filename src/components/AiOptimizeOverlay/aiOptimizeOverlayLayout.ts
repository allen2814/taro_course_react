type AiOptimizeDotLayout = {
  key: number
  left: number
  top: number
  delay: string
  sizeMax: number
}

type CreateAiOptimizeDotsOptions = {
  size: number
  dotCount: number
  dotSizeMin: number
  dotSizeMax: number
  edgeInset: number
  ringBandWidth: number
  sectorFill: number
  angleWander: number
  floatMargin: number
  floatDurationMs: number
  layoutSeed: number
}

function createSeededRandom(seed: number) {
  let state = seed

  return () => {
    state = (state * 9301 + 49297) % 233280
    return state / 233280
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function createAiOptimizeDots({
  size,
  dotCount,
  dotSizeMin,
  dotSizeMax,
  edgeInset,
  ringBandWidth,
  sectorFill,
  angleWander,
  floatMargin,
  floatDurationMs,
  layoutSeed,
}: CreateAiOptimizeDotsOptions): AiOptimizeDotLayout[] {
  const random = createSeededRandom(layoutSeed)
  const center = size / 2
  const ringRadius = size / 2 - edgeInset - dotSizeMax / 2 - floatMargin
  const sectorAngle = (Math.PI * 2) / dotCount
  const ringPhase = random() * Math.PI * 2

  const slotOrder = Array.from({ length: dotCount }, (_, index) => index)
  for (let index = slotOrder.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[slotOrder[index], slotOrder[swapIndex]] = [slotOrder[swapIndex], slotOrder[index]]
  }

  return slotOrder.map((slotIndex, index) => {
    const sizeMax = dotSizeMin + random() * (dotSizeMax - dotSizeMin)
    const halfDot = sizeMax / 2
    const slotStart = ringPhase + slotIndex * sectorAngle
    const angleInSlot = random() * sectorAngle * sectorFill
    const angle = slotStart + angleInSlot + (random() - 0.5) * angleWander
    const radius = ringRadius + (random() - 0.5) * ringBandWidth

    const left = clamp(
      center + radius * Math.cos(angle) - halfDot,
      floatMargin,
      size - sizeMax - floatMargin,
    )
    const top = clamp(
      center + radius * Math.sin(angle) - halfDot,
      floatMargin,
      size - sizeMax - floatMargin,
    )

    return {
      key: index,
      left,
      top,
      sizeMax: Math.round(sizeMax * 10) / 10,
      delay: `${random() * floatDurationMs}ms`,
    }
  })
}

export type { AiOptimizeDotLayout }
