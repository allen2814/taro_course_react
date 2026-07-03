export const MEDIA_PROGRESS_BAR = {
  trackWidth: 343,
  trackHeight: 4,
  trackRadius: 53,
  trackBackground: '#ffffff4d',
  progressBackground: '#6366F1',
  thumbSize: 8,
  thumbColor: '#FFFFFF',
  timeGap: 8,
  timeColor: '#d0d0d0',
} as const

export function formatMediaTime(seconds: number) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0
  const minutes = Math.floor(safeSeconds / 60)
  const remainSeconds = safeSeconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(remainSeconds).padStart(2, '0')}`
}

export function parseMediaDurationLabel(label?: string) {
  if (!label) {
    return 0
  }

  const [minutesPart, secondsPart] = label.split(':')
  const minutes = Number.parseInt(minutesPart ?? '0', 10)
  const seconds = Number.parseInt(secondsPart ?? '0', 10)

  if (Number.isNaN(minutes) || Number.isNaN(seconds)) {
    return 0
  }

  return minutes * 60 + seconds
}

export function getMediaProgressRatio(currentTime: number, duration: number) {
  if (!Number.isFinite(duration) || duration <= 0) {
    return 0
  }

  return Math.min(1, Math.max(0, currentTime / duration))
}
