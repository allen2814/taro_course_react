import { Image, Text, View } from '@tarojs/components'

import { POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

export function PointsUsageSection() {
  const { usageItems, usageTitleToListGap, usageItemGap } = POINTS_RECHARGE_PAGE

  return (
    <View className='box-border w-full'>
      <Text className='self-stretch text-[15px] font-medium leading-normal text-[#f7f7f7]'>积分用途</Text>
      <View
        className='box-border flex w-full flex-col'
        style={{ marginTop: `${usageTitleToListGap}px`, gap: `${usageItemGap}px` }}
      >
        {usageItems.map((item) => (
          <View key={item.id} className='box-border flex w-full flex-row items-center'>
            <Image
              className='block shrink-0'
              style={{ width: '50px', height: '50px' }}
              src={item.icon}
              mode='aspectFit'
            />
            <View
              className='box-border flex min-w-0 flex-1 flex-col'
              style={{ marginLeft: '12px', gap: '2px' }}
            >
              <Text className='block text-[13px] font-medium leading-normal text-[#f7f7f7]'>
                {item.title}
              </Text>
              <Text className='block text-[11px] font-normal leading-normal text-[#8d8c91]'>
                {item.description}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
