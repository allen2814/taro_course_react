import { Image, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { TABBAR_ICONS, type TabKey } from '@/constants/homeImages'

const TAB_ITEMS: { key: TabKey; url: string }[] = [
  { key: 'home', url: '/pages/index/index' },
  { key: 'resources', url: '/pages/resources/index' },
  { key: 'mine', url: '/pages/mine/index' },
]

type CustomTabBarProps = {
  activeTab: TabKey
}

export function CustomTabBar({ activeTab }: CustomTabBarProps) {
  const handleTabClick = (key: TabKey, url: string) => {
    if (key === activeTab) return
    void Taro.redirectTo({ url })
  }

  return (
    <View className='box-border flex w-[283px] flex-row items-center justify-between rounded-[100px] px-[32px] py-[14px] shadow-[0_0_9px_0_#0000004d] backdrop-blur-[10px] [background:linear-gradient(270deg,#2e3138cc_0%,#424a5acc_100%)]'>
      {TAB_ITEMS.map(({ key, url }) => {
        const icons = TABBAR_ICONS[key]
        const selected = activeTab === key
        return (
          <View
            key={key}
            className='box-border flex h-[22px] w-[22px] shrink-0 items-center justify-center'
            onClick={() => handleTabClick(key, url)}
          >
            <Image
              className='block h-[22px] w-[22px]'
              src={selected ? icons.selected : icons.default}
              mode='aspectFit'
            />
          </View>
        )
      })}
    </View>
  )
}
