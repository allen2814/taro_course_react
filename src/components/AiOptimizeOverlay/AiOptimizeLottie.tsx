import { View } from '@tarojs/components'
import { memo } from 'react'

import { LottieAnimation } from '@/components/LottieAnimation/LottieAnimation'
import { LOTTIE_ANIMATIONS } from '@/constants/lottieAnimations'

type AiOptimizeLottieProps = {
  size: number
}

export const AiOptimizeLottie = memo(function AiOptimizeLottie({ size }: AiOptimizeLottieProps) {
  return (
    <View className='relative z-0 box-border' style={{ width: `${size}px`, height: `${size}px` }}>
      <LottieAnimation animationData={LOTTIE_ANIMATIONS.aiOptimize} width={size} height={size} />
    </View>
  )
})
