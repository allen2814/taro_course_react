import { Image, Text, View } from '@tarojs/components'

import { MINE_INFO_CARDS } from '@/constants/mineProfile'

type InfoCardProps = {
  background: string
  title: string
  subtitle: string
  actionIcon: string
}

function InfoCard({ background, title, subtitle, actionIcon }: InfoCardProps) {
  const { cardWidth, cardHeight, actionWidth, actionHeight } = MINE_INFO_CARDS

  return (
    <View
      className='relative box-border shrink-0 overflow-hidden'
      style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
    >
      <Image
        className='absolute left-0 top-0 z-0 block h-full w-full'
        src={background}
        mode='aspectFill'
      />
      <View className='relative z-1 box-border flex h-full flex-col py-[12px] pl-[14px]'>
        <Text className='mb-[2px] text-[15px] font-medium leading-normal text-[#f7f7f7]'>{title}</Text>
        <Text className='text-[13px] font-normal leading-normal text-[#d0d0d0]'>{subtitle}</Text>
        <Image
          className='mt-[15px] block'
          style={{ width: `${actionWidth}px`, height: `${actionHeight}px` }}
          src={actionIcon}
          mode='aspectFit'
        />
      </View>
    </View>
  )
}

export function MineInfoCards() {
  const { membership, points } = MINE_INFO_CARDS

  return (
    <View className='box-border flex w-full flex-row justify-between'>
      <InfoCard {...membership} />
      <InfoCard {...points} />
    </View>
  )
}
