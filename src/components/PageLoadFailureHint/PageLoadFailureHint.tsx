import { Text, View } from '@tarojs/components'
import type { FC } from 'react'

import { reLaunchToAppHome } from '@/utils/navigateHome'

export type PageLoadFailureHintProps = {
  /** 主说明（已由业务侧转为友好文案时传入） */
  message: string
  /** 次要说明（如环境配置指引等较长文字） */
  detail?: string
  onRetry?: () => void
  retryLabel?: string
  /** 默认展示「返回首页」 */
  showGoHome?: boolean
  goHomeLabel?: string
}

/** 加载失败时的缺省区：插画感占位 + 返回首页 / 可选重试 */
export const PageLoadFailureHint: FC<PageLoadFailureHintProps> = ({
  message,
  detail,
  onRetry,
  retryLabel = '重新加载',
  showGoHome = true,
  goHomeLabel = '返回首页',
}) => {
  return (
    <View className='box-border flex w-full flex-col items-center px-[24px] py-[40px]'>
      <View className='relative mb-[20px] flex h-[112px] w-[112px] items-center justify-center rounded-full bg-[#FFF0EB]'>
        <View className='absolute h-[56px] w-[56px] rounded-full bg-[#FFD6CC]/60' />
        <View className='relative flex h-[48px] w-[40px] flex-col items-center justify-end rounded-[8px] border-2 border-solid border-[#FF5730]/35 bg-white pb-[8px] shadow-sm'>
          <View className='mb-[6px] h-[8px] w-[8px] rounded-full bg-[#FF5730]' />
          <View className='h-[2px] w-[20px] rounded-[1px] bg-[#E4E8EB]' />
          <View className='mt-[3px] h-[2px] w-[14px] rounded-[1px] bg-[#E4E8EB]' />
        </View>
      </View>
      <Text className='text-center text-[17px] font-semibold leading-snug text-[#2C2C3C]'>加载未成功</Text>
      <Text className='mt-[10px] max-w-[300px] text-center text-[14px] font-normal leading-relaxed text-[#74788A]'>
        {message}
      </Text>
      {detail ? (
        <Text className='mt-[8px] max-w-[320px] text-center text-[12px] font-normal leading-relaxed text-[#A6A7AF]'>
          {detail}
        </Text>
      ) : null}
      <View className='mt-[28px] box-border flex w-full max-w-[320px] flex-col gap-[12px]'>
        {onRetry ? (
          <View
            className='box-border flex h-[44px] w-full items-center justify-center rounded-[22px] bg-[#FF5730]'
            onClick={onRetry}
          >
            <Text className='text-[16px] font-bold leading-none text-white'>{retryLabel}</Text>
          </View>
        ) : null}
        {showGoHome ? (
          <View
            className='box-border flex h-[44px] w-full items-center justify-center rounded-[22px] border border-solid border-[#E4E8EB] bg-white'
            onClick={() => reLaunchToAppHome()}
          >
            <Text className='text-[16px] font-semibold leading-none text-[#2C2C3C]'>{goHomeLabel}</Text>
          </View>
        ) : null}
      </View>
    </View>
  )
}
