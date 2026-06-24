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
  angleJitter: number
  radiusJitter: number
  tangentialJitter: number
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
  angleJitter,
  radiusJitter,
  tangentialJitter,
  floatMargin,
  floatDurationMs,
  layoutSeed,
}: CreateAiOptimizeDotsOptions): AiOptimizeDotLayout[] {
  const random = createSeededRandom(layoutSeed)
  const center = size / 2
  const layoutRadius = size / 2 - edgeInset - dotSizeMax / 2 - floatMargin

  return Array.from({ length: dotCount }, (_, index) => {
    const sizeMax = dotSizeMin + random() * (dotSizeMax - dotSizeMin)
    const halfDot = sizeMax / 2
    const baseAngle = (index / dotCount) * Math.PI * 2 - Math.PI / 2
    const angle = baseAngle + (random() - 0.5) * angleJitter
    const radius = layoutRadius + (random() - 0.5) * radiusJitter
    const tangential = (random() - 0.5) * tangentialJitter

    const left = clamp(
      center + radius * Math.cos(angle) - tangential * Math.sin(angle) - halfDot,
      floatMargin,
      size - sizeMax - floatMargin,
    )
    const top = clamp(
      center + radius * Math.sin(angle) + tangential * Math.cos(angle) - halfDot,
      floatMargin,
      size - sizeMax - floatMargin,
    )

    return {
      key: index,
      left,
      top,
      sizeMax: Math.round(sizeMax * 10) / 10,
      delay: `${(index / dotCount) * floatDurationMs + random() * 240}ms`,
    }
  })
}

export type { AiOptimizeDotLayout }
