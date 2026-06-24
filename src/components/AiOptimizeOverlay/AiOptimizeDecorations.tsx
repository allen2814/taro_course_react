import { CoverView, Text, View } from '@tarojs/components'
import { memo, useEffect, useMemo, useState } from 'react'

import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'

import { createAiOptimizeDots } from './aiOptimizeOverlayLayout'

import './AiOptimizeOverlay.css'

type AiOptimizeDecorationsProps = {
  size: number
  duration: number
}

const { aiOptimizeOverlay: OVERLAY } = CREATE_STORY_SCRIPT_STEP
const IS_WEAPP = process.env.TARO_ENV === 'weapp'

const AiOptimizeProgressText = memo(function AiOptimizeProgressText({
  duration,
  tickMs,
  useCoverView,
}: {
  duration: number
  tickMs: number
  useCoverView: boolean
}) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setProgress(0)
    const startAt = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - startAt
      setProgress(Math.min(99, Math.floor((elapsed / duration) * 100)))

      if (elapsed >= duration) {
        clearInterval(timer)
      }
    }, tickMs)

    return () => clearInterval(timer)
  }, [duration, tickMs])

  const label = `AI 优化中 ${progress}%`

  if (useCoverView) {
    return (
      <CoverView className='ai-optimize-progress-text ai-optimize-progress-text--cover'>
        {label}
      </CoverView>
    )
  }

  return <Text className='ai-optimize-progress-text'>{label}</Text>
})

export const AiOptimizeDecorations = memo(function AiOptimizeDecorations({
  size,
  duration,
}: AiOptimizeDecorationsProps) {
  const dots = useMemo(
    () =>
      createAiOptimizeDots({
        size,
        dotCount: OVERLAY.dotCount,
        dotSizeMin: OVERLAY.dotSizeMin,
        dotSizeMax: OVERLAY.dotSizeMax,
        edgeInset: OVERLAY.dotEdgeInset,
        angleJitter: OVERLAY.dotAngleJitter,
        radiusJitter: OVERLAY.dotRadiusJitter,
        tangentialJitter: OVERLAY.dotTangentialJitter,
        floatMargin: OVERLAY.dotFloatMargin,
        floatDurationMs: OVERLAY.dotFloatDurationMs,
        layoutSeed: OVERLAY.layoutSeed,
      }),
    [size],
  )

  const dotAnimationDuration = `${OVERLAY.dotFloatDurationMs}ms`

  if (IS_WEAPP) {
    return (
      <CoverView
        className='ai-optimize-decorations ai-optimize-decorations--cover'
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        {dots.map((dot) => (
          <CoverView
            key={dot.key}
            className='ai-optimize-dot ai-optimize-dot--cover'
            style={{
              left: `${dot.left}px`,
              top: `${dot.top}px`,
              width: `${dot.sizeMax}px`,
              height: `${dot.sizeMax}px`,
            }}
          />
        ))}

        <CoverView className='ai-optimize-progress-center ai-optimize-progress-center--cover'>
          <AiOptimizeProgressText
            duration={duration}
            tickMs={OVERLAY.progressTickMs}
            useCoverView
          />
        </CoverView>
      </CoverView>
    )
  }

  return (
    <View
      className='ai-optimize-decorations pointer-events-none absolute left-0 top-0 z-1 box-border overflow-hidden'
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      {dots.map((dot) => (
        <View
          key={dot.key}
          className='ai-optimize-dot'
          style={{
            left: `${dot.left}px`,
            top: `${dot.top}px`,
            width: `${dot.sizeMax}px`,
            height: `${dot.sizeMax}px`,
            animationDelay: dot.delay,
            animationDuration: dotAnimationDuration,
          }}
        />
      ))}

      <View className='ai-optimize-progress-center'>
        <AiOptimizeProgressText duration={duration} tickMs={OVERLAY.progressTickMs} useCoverView={false} />
      </View>
    </View>
  )
})
