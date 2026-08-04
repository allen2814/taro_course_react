import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { TABBAR, TABBAR_ITEMS, type TabKey } from '@/constants/homeImages'

type CustomTabBarProps = {
  activeTab: TabKey
}

export function CustomTabBar({ activeTab }: CustomTabBarProps) {
  const handleTabClick = (key: TabKey, url: string) => {
    if (key === activeTab) return
    void Taro.redirectTo({ url })
  }

  return (
    <View
      className='box-border flex w-full flex-row items-start justify-between bg-white'
      style={{
        width: `${TABBAR.width}px`,
        maxWidth: '100%',
        height: `${TABBAR.height}px`,
        paddingTop: `${TABBAR.paddingY}px`,
        paddingBottom: `${TABBAR.paddingY}px`,
        paddingLeft: `${TABBAR.paddingX}px`,
        paddingRight: `${TABBAR.paddingX}px`,
      }}
    >
      {TABBAR_ITEMS.map((item) => {
        const selected = activeTab === item.key
        return (
          <View
            key={item.key}
            className='box-border flex flex-col items-center'
            style={{ gap: `${TABBAR.iconToLabelGap}px` }}
            onClick={() => handleTabClick(item.key, item.url)}
          >
            <Image
              className='block'
              style={{
                width: `${TABBAR.iconSize}px`,
                height: `${TABBAR.iconSize}px`,
              }}
              src={selected ? item.selected : item.default}
              mode='aspectFit'
            />
            <Text
              className={
                selected
                  ? 'text-[11px] font-medium leading-[18px] tracking-[0.88px] text-[#2c2c3c]'
                  : 'text-[10px] font-normal leading-[18px] tracking-[0.8px] text-[#74788a]'
              }
            >
              {item.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}
