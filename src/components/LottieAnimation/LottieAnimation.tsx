import { Canvas, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { memo, useEffect, useRef, useState } from 'react'
import lottie from 'lottie-miniprogram'

type LottieAnimationProps = {
  animationData: Record<string, unknown>
  width: number
  height: number
  loop?: boolean
  autoplay?: boolean
  className?: string
}

let lottieCanvasSeed = 0

function LottieAnimationComponent({
  animationData,
  width,
  height,
  loop = true,
  autoplay = true,
  className,
}: LottieAnimationProps) {
  const canvasIdRef = useRef(`lottie-canvas-${++lottieCanvasSeed}`)
  const animationRef = useRef<ReturnType<typeof lottie.loadAnimation> | null>(null)
  const canvasNodeRef = useRef<{
    getContext: (type: '2d') => CanvasRenderingContext2D
    width: number
    height: number
  } | null>(null)
  const [frameReady, setFrameReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    setFrameReady(false)

    const clearCanvas = () => {
      const canvas = canvasNodeRef.current
      if (!canvas) {
        return
      }

      const context = canvas.getContext('2d')
      context.clearRect(0, 0, width, height)
    }

    const initAnimation = (canvas: {
      getContext: (type: '2d') => CanvasRenderingContext2D
      width: number
      height: number
    }) => {
      canvasNodeRef.current = canvas
      const context = canvas.getContext('2d')
      const dpr = Taro.getSystemInfoSync().pixelRatio || 1

      canvas.width = width * dpr
      canvas.height = height * dpr
      context.scale(dpr, dpr)
      context.clearRect(0, 0, width, height)

      lottie.setup(canvas)

      if (animationRef.current) {
        animationRef.current.destroy()
      }

      const animation = lottie.loadAnimation({
        loop,
        autoplay,
        animationData,
        rendererSettings: {
          context,
        },
      })

      animationRef.current = animation

      const handleFirstFrame = () => {
        if (!cancelled) {
          setFrameReady(true)
        }
        animation.removeEventListener('enterFrame', handleFirstFrame)
      }

      animation.addEventListener('enterFrame', handleFirstFrame)
    }

    const loadAnimation = (attempt = 0) => {
      Taro.createSelectorQuery()
        .select(`#${canvasIdRef.current}`)
        .fields({ node: true, size: true })
        .exec((res) => {
          if (cancelled) {
            return
          }

          if (!res?.[0]?.node) {
            if (attempt < 8) {
              setTimeout(() => loadAnimation(attempt + 1), 32 * (attempt + 1))
            }
            return
          }

          initAnimation(
            res[0].node as {
              getContext: (type: '2d') => CanvasRenderingContext2D
              width: number
              height: number
            },
          )
        })
    }

    Taro.nextTick(() => loadAnimation())

    return () => {
      cancelled = true
      setFrameReady(false)
      animationRef.current?.destroy()
      animationRef.current = null
      clearCanvas()
      canvasNodeRef.current = null
    }
  }, [animationData, width, height, loop, autoplay])

  return (
    <View className={className}>
      <Canvas
        id={canvasIdRef.current}
        type='2d'
        className='block'
        hidden={!frameReady}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          opacity: frameReady ? 1 : 0,
        }}
      />
    </View>
  )
}

export const LottieAnimation = memo(LottieAnimationComponent)
