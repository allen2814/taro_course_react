import { Image, Text, View } from '@tarojs/components'
import type { PropsWithChildren, ReactNode } from 'react'

import { EMPTY_STATE } from '@/constants/emptyState'

type EmptyStateProps = PropsWithChildren<{
  action?: {
    label: string
    onClick: () => void
  }
  content?: ReactNode
}>

export function EmptyState({ children, content, action }: EmptyStateProps) {
  const { imageWidth, imageHeight, imageToContentGap, actionGap, actionHeight, actionRadius, image } =
    EMPTY_STATE

  return (
    <View className='box-border flex w-full flex-col items-center justify-center px-[16px]'>
      <Image
        className='block'
        style={{ width: `${imageWidth}px`, height: `${imageHeight}px` }}
        src={image}
        mode='aspectFit'
      />
      <View
        className='box-border flex w-full flex-col items-center'
        style={{ marginTop: `${imageToContentGap}px` }}
      >
        {content ?? children}
      </View>
      {action ? (
        <View
          className='box-border flex w-full items-center justify-center [background:linear-gradient(90deg,#667AFF_0%,#8B39FF_100%)]'
          style={{
            marginTop: `${actionGap}px`,
            height: `${actionHeight}px`,
            borderRadius: `${actionRadius}px`,
          }}
          onClick={action.onClick}
        >
          <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>{action.label}</Text>
        </View>
      ) : null}
    </View>
  )
}
