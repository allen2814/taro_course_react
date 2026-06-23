import { Text, View } from '@tarojs/components'

import {
  POINTS_DETAIL_POPUP,
  type PointsDetailRecord,
  formatPointsDetailAmount,
} from '@/constants/pointsDetailPopup'

type PointsDetailListItemProps = {
  item: PointsDetailRecord
}

function PointsDetailListItem({ item }: PointsDetailListItemProps) {
  const amountText = formatPointsDetailAmount(item.amount)
  const amountColor = item.amount > 0 ? '#6366f1' : '#f7f7f7'

  return (
    <View className='box-border flex w-full flex-row items-center justify-between'>
      <View className='box-border flex min-w-0 flex-1 flex-col' style={{ gap: '2px' }}>
        <Text className='block text-[15px] font-normal leading-normal text-[#f7f7f7]'>{item.title}</Text>
        <Text className='block text-[13px] font-normal leading-normal text-[#8d8c91]'>{item.time}</Text>
      </View>
      <Text
        className='box-border shrink-0 text-[15px] font-medium leading-normal'
        style={{ color: amountColor, marginLeft: '12px' }}
      >
        {amountText}
      </Text>
    </View>
  )
}

type PointsDetailListProps = {
  items: readonly PointsDetailRecord[]
}

export function PointsDetailList({ items }: PointsDetailListProps) {
  const { listItemGap } = POINTS_DETAIL_POPUP

  return (
    <View className='box-border flex w-full flex-col'>
      {items.map((item, index) => (
        <View
          key={item.id}
          className='box-border w-full'
          style={index > 0 ? { marginTop: `${listItemGap}px` } : undefined}
        >
          <PointsDetailListItem item={item} />
        </View>
      ))}
      <Text className='mt-[16px] block w-full text-center text-[13px] font-normal leading-normal text-[#8d8c91]'>
        没有更多了~
      </Text>
    </View>
  )
}
