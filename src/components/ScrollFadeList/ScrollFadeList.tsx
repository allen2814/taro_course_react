import { ScrollView, View } from '@tarojs/components'
import type { CSSProperties, PropsWithChildren } from 'react'

type ScrollFadeListProps = PropsWithChildren<{
  /** 列表底部留白，避免最后一项被固定按钮 / Tab 遮挡 */
  bottomInset?: number
  /** 渐隐区域高度 */
  fadeHeight?: number
  /** 渐隐终点颜色，需与父容器背景一致 */
  fadeColor?: string
  /** 渐隐区域距容器底部的偏移，让渐隐线在固定按钮上方一点 */
  fadeBottomOffset?: number
  className?: string
  style?: CSSProperties
}>

export function ScrollFadeList({
  children,
  bottomInset = 0,
  fadeHeight = 40,
  fadeColor = '#242424',
  fadeBottomOffset = 0,
  className,
  style,
}: ScrollFadeListProps) {
  return (
    <View
      className={`relative box-border min-h-0 w-full flex-1 ${className ?? ''}`}
      style={style}
    >
      <ScrollView
        scrollY
        enhanced
        showScrollbar={false}
        className='box-border h-full w-full'
        style={{ minHeight: 0 }}
      >
        {children}
        {bottomInset > 0 ? <View style={{ height: `${bottomInset}px` }} /> : null}
      </ScrollView>
      <View
        className='pointer-events-none absolute left-0 right-0'
        style={{
          bottom: `${fadeBottomOffset}px`,
          height: `${fadeHeight}px`,
          background: `linear-gradient(180deg, ${fadeColor}00 0%, ${fadeColor} 100%)`,
        }}
      />
    </View>
  )
}
