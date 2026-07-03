import { Image, Text, View } from '@tarojs/components'
import type { CSSProperties } from 'react'

export type StarPointsLabelProps = {
  label: string
  starIcon: string
  starSize: number
  gap?: number
  textClassName?: string
  color?: string
  className?: string
  style?: CSSProperties
}

export function StarPointsLabel({
  label,
  starIcon,
  starSize,
  gap = 4,
  textClassName = 'text-[11px] font-medium leading-none',
  color,
  className,
  style,
}: StarPointsLabelProps) {
  return (
    <View
      className={`box-border inline-flex flex-row items-center ${className ?? ''}`}
      style={{ gap: `${gap}px`, ...style }}
    >
      <Image
        className='block shrink-0'
        style={{ width: `${starSize}px`, height: `${starSize}px` }}
        src={starIcon}
        mode='aspectFit'
      />
      <Text className={textClassName} style={color ? { color } : undefined}>
        {label}
      </Text>
    </View>
  )
}
