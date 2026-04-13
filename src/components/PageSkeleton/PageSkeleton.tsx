import { View } from '@tarojs/components'
import type { FC } from 'react'

/** 首页「精选课程」Tab：轮播位 + 若干与 CommonCover 相近的横卡占位 */
export const HomeFeaturedSkeleton: FC = () => (
  <View className='mt-[16px] box-border w-full'>
    <View className='box-border aspect-[49/20] w-full overflow-hidden rounded-[6px] bg-[#eceef2] animate-pulse' />
    <View className='mt-[20px] box-border flex w-full flex-col gap-[12px]'>
      <View className='h-[20px] w-[45%] rounded-[4px] bg-[#eceef2] animate-pulse' />
      {[0, 1, 2].map((i) => (
        <View key={i} className='box-border flex w-full flex-row'>
          <View
            className='box-border shrink-0 rounded-[6px] bg-[#eceef2] animate-pulse'
            style={{ width: '150px', height: '84px' }}
          />
          <View className='box-border ml-[10px] flex min-w-0 flex-1 flex-col justify-center gap-[8px]'>
            <View className='h-[14px] w-[92%] rounded bg-[#eceef2] animate-pulse' />
            <View className='h-[12px] w-[55%] rounded bg-[#eceef2] animate-pulse' />
            <View className='h-[12px] w-[72%] rounded bg-[#eceef2] animate-pulse' />
          </View>
        </View>
      ))}
    </View>
    <View className='mt-[20px] h-[20px] w-[38%] rounded-[4px] bg-[#eceef2] animate-pulse' />
    <View className='mt-[12px] box-border flex w-full flex-col gap-[12px]'>
      {[0, 1].map((i) => (
        <View key={`b-${i}`} className='box-border flex w-full flex-row'>
          <View
            className='box-border shrink-0 rounded-[6px] bg-[#eceef2] animate-pulse'
            style={{ width: '150px', height: '84px' }}
          />
          <View className='box-border ml-[10px] flex min-w-0 flex-1 flex-col justify-center gap-[8px]'>
            <View className='h-[14px] w-[88%] rounded bg-[#eceef2] animate-pulse' />
            <View className='h-[12px] w-[48%] rounded bg-[#eceef2] animate-pulse' />
            <View className='h-[12px] w-[68%] rounded bg-[#eceef2] animate-pulse' />
          </View>
        </View>
      ))}
    </View>
  </View>
)

/** 课程详情：轮播、价格区、标题、Tab、正文占位 */
export const CourseDetailSkeleton: FC = () => (
  <View className='box-border w-full'>
    <View className='mt-[16px] box-border aspect-[49/20] w-full overflow-hidden rounded-[6px] bg-[#eceef2] animate-pulse' />
    <View className='mt-[16px] box-border flex w-full flex-row flex-wrap items-end gap-[10px]'>
      <View className='h-[26px] w-[72px] rounded bg-[#eceef2] animate-pulse' />
      <View className='mb-[2px] h-[15px] w-[52px] rounded bg-[#eceef2] animate-pulse' />
    </View>
    <View className='mt-[8px] h-[13px] w-[68%] rounded bg-[#eceef2] animate-pulse' />
    <View className='mt-[12px] h-[19px] w-[92%] rounded bg-[#eceef2] animate-pulse' />
    <View className='mt-[32px] box-border flex w-full flex-row justify-center gap-[60px]'>
      <View className='h-[17px] w-[40px] rounded bg-[#eceef2] animate-pulse' />
      <View className='h-[17px] w-[40px] rounded bg-[#eceef2] animate-pulse' />
    </View>
    <View className='-mx-[16px] mt-[10px] box-border h-px w-[calc(100%+32px)] bg-[#E4E8EB]' />
    <View className='mt-[15px] box-border flex w-full flex-col gap-[10px]'>
      <View className='h-[14px] w-full rounded bg-[#eceef2] animate-pulse' />
      <View className='h-[14px] w-full rounded bg-[#eceef2] animate-pulse' />
      <View className='h-[14px] w-[88%] rounded bg-[#eceef2] animate-pulse' />
      <View className='mt-[6px] h-[120px] w-full rounded-[6px] bg-[#eceef2] animate-pulse' />
    </View>
  </View>
)

/** 微信登录页静默阶段 */
export const LoginSilentSkeleton: FC = () => (
  <View className='flex w-full flex-col items-center gap-3 px-6'>
    <View className='h-[12px] w-[160px] rounded bg-[#eceef2] animate-pulse' />
    <View className='h-[12px] w-[120px] rounded bg-[#eceef2] animate-pulse' />
    <View className='mt-2 h-[40px] w-[280px] max-w-[90%] rounded-[20px] bg-[#eceef2] animate-pulse' />
  </View>
)
