import { View } from '@tarojs/components'

import { AiOptimizeDecorations } from './AiOptimizeDecorations'
import { AiOptimizeLottie } from './AiOptimizeLottie'

type AiOptimizeOverlayProps = {
  sessionKey: number
  size: number
  duration: number
}

export function AiOptimizeOverlay({ sessionKey, size, duration }: AiOptimizeOverlayProps) {
  return (
    <View
      className='relative box-border overflow-hidden'
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <AiOptimizeLottie size={size} />
      <AiOptimizeDecorations key={sessionKey} size={size} duration={duration} />
    </View>
  )
}
