import { Image, Text, View } from '@tarojs/components'
import type { FC } from 'react'

export type CommonCoverProps = {
  coverSrc: string
  title: string
  startTime: string
  intro: string
  /** 传入数字时与简介同一行展示金额；不传则不展示金额 */
  price?: number | null
  className?: string
  /** 整卡点击（如跳转课程详情） */
  onClick?: () => void
}

/**
 * 课程横卡封面：左图右文；文案单行超出省略。
 * （设计稿命名 commenCover，组件名使用正确拼写 CommonCover）
 */
export const CommonCover: FC<CommonCoverProps> = ({
  coverSrc,
  title,
  startTime,
  intro,
  price,
  className = '',
  onClick,
}) => {
  const showPrice = price != null && !Number.isNaN(Number(price))

  return (
    <View className={`box-border flex w-full min-w-0 flex-row ${className}`} onClick={onClick}>
      <Image
        className='box-border shrink-0 rounded-[6px]'
        src={coverSrc}
        mode='aspectFit'
        style={{ width: '150px', height: '84px' }}
      />
      <View className='box-border ml-[10px] flex min-w-0 flex-1 flex-col'>
        <Text
          className='block w-full truncate text-[13px] font-normal leading-normal text-[#2c2c3c]'
          numberOfLines={1}
        >
          {title}
        </Text>
        <Text
          className='mt-[3px] block w-full truncate text-[11px] font-normal leading-normal text-[#74788a]'
          numberOfLines={1}
        >
          {startTime}
        </Text>
        <View className='mt-[20px] flex min-w-0 flex-row items-baseline justify-between gap-[6px]'>
          <View className='min-w-0 flex-1'>
            <Text
              className='block w-full truncate text-[11px] font-normal leading-normal text-[#a6a7af]'
              numberOfLines={1}
            >
              {intro}
            </Text>
          </View>
          {showPrice ? (
            <View className='box-border flex shrink-0 flex-row items-baseline text-[#ff5730]'>
              <Text className='text-[11px] font-normal leading-none'>￥</Text>
              <Text className='text-[15px] font-bold leading-none'>{String(price)}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  )
}
