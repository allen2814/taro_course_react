import { useCallback, useState } from 'react'

import { getUserPointsBalance } from '@/utils/pointsBalance'

export function useInsufficientPoints() {
  const [visible, setVisible] = useState(false)
  const [requiredPoints, setRequiredPoints] = useState(0)
  const remainingPoints = getUserPointsBalance()

  const close = useCallback(() => {
    setVisible(false)
  }, [])

  const tryRequirePoints = useCallback(
    (required: number, onSuccess?: () => void) => {
      if (remainingPoints < required) {
        setRequiredPoints(required)
        setVisible(true)
        return false
      }

      onSuccess?.()
      return true
    },
    [remainingPoints],
  )

  return {
    visible,
    requiredPoints,
    remainingPoints,
    close,
    tryRequirePoints,
  }
}
