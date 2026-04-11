import { Text, View } from '@tarojs/components'
import type { FC, ReactNode } from 'react'

export type SectionTitleBannerProps = {
  children: ReactNode
  className?: string
}

/** 分区标题：与下方内容间距用 pb-[12px] 实现 */
export const SectionTitleBanner: FC<SectionTitleBannerProps> = ({ children, className = '' }) => {
  return (
    <View className={`box-border pb-[12px] ${className}`}>
      <Text className='text-[15px] font-medium leading-normal text-[#2c2c3c]'>{children}</Text>
    </View>
  )
}
