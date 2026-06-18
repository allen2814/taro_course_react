import { Image, View } from '@tarojs/components'
import type { PropsWithChildren } from 'react'

import { CustomTabBar } from '@/components/CustomTabBar/CustomTabBar'
import { HOME_BG, type TabKey } from '@/constants/homeImages'

type MainLayoutProps = PropsWithChildren<{
  activeTab: TabKey
}>

export function MainLayout({ activeTab, children }: MainLayoutProps) {
  return (
    <View className='relative box-border h-screen w-full'>
      <View className='pointer-events-none absolute inset-0 overflow-hidden'>
        <Image className='block h-full w-full' src={HOME_BG} mode='aspectFill' />
      </View>
      <View className='relative z-1 box-border h-full w-full'>{children}</View>
      <View className='pointer-events-none absolute bottom-[32px] left-0 z-10 box-border flex w-full justify-center'>
        <View className='pointer-events-auto'>
          <CustomTabBar activeTab={activeTab} />
        </View>
      </View>
    </View>
  )
}
