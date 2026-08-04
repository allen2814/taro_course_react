import { View } from '@tarojs/components'
import type { PropsWithChildren } from 'react'

import { CustomTabBar } from '@/components/CustomTabBar/CustomTabBar'
import { TABBAR, type TabKey } from '@/constants/homeImages'

type MainLayoutProps = PropsWithChildren<{
  activeTab: TabKey
}>

export function MainLayout({ activeTab, children }: MainLayoutProps) {
  return (
    <View className='relative box-border h-screen w-full overflow-hidden bg-[#f7f7f7]'>
      <View
        className='relative z-1 box-border w-full overflow-hidden'
        style={{ height: `calc(100vh - ${TABBAR.height}px)` }}
      >
        {children}
      </View>
      <View className='absolute bottom-0 left-0 z-10 box-border w-full'>
        <CustomTabBar activeTab={activeTab} />
      </View>
    </View>
  )
}
