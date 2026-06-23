import { Canvas, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef } from 'react'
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

export function LottieAnimation({
  animationData,
  width,
  height,
  loop = true,
  autoplay = true,
  className,
}: LottieAnimationProps) {
  const canvasIdRef = useRef(`lottie-canvas-${++lottieCanvasSeed}`)
  const animationRef = useRef<ReturnType<typeof lottie.loadAnimation> | null>(null)

  useEffect(() => {
    let cancelled = false

    const loadAnimation = () => {
      Taro.createSelectorQuery()
        .select(`#${canvasIdRef.current}`)
        .fields({ node: true, size: true })
        .exec((res) => {
          if (cancelled || !res?.[0]?.node) {
            return
          }

          const canvas = res[0].node as {
            getContext: (type: '2d') => CanvasRenderingContext2D
            width: number
            height: number
          }
          const context = canvas.getContext('2d')
          const dpr = Taro.getSystemInfoSync().pixelRatio || 1

          canvas.width = width * dpr
          canvas.height = height * dpr
          context.scale(dpr, dpr)

          lottie.setup(canvas)

          if (animationRef.current) {
            animationRef.current.destroy()
          }

          animationRef.current = lottie.loadAnimation({
            loop,
            autoplay,
            animationData,
            rendererSettings: {
              context,
            },
          })
        })
    }

    Taro.nextTick(loadAnimation)

    return () => {
      cancelled = true
      animationRef.current?.destroy()
      animationRef.current = null
    }
  }, [animationData, width, height, loop, autoplay])

  return (
    <View className={className}>
      <Canvas
        id={canvasIdRef.current}
        type='2d'
        className='block'
        style={{ width: `${width}px`, height: `${height}px` }}
      />
    </View>
  )
}
