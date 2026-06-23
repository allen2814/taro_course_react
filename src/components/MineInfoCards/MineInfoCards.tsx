import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { MINE_INFO_CARDS } from '@/constants/mineProfile'
import { MEMBERSHIP_CENTER_PAGE } from '@/constants/membershipCenter'
import { POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

type InfoCardProps = {
  background: string
  title: string
  subtitle: string
  actionIcon: string
  onActionClick?: () => void
}

function InfoCard({ background, title, subtitle, actionIcon, onActionClick }: InfoCardProps) {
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
        <View className='mt-[15px] box-border' onClick={onActionClick}>
          <Image
            className='block'
            style={{ width: `${actionWidth}px`, height: `${actionHeight}px` }}
            src={actionIcon}
            mode='aspectFit'
          />
        </View>
      </View>
    </View>
  )
}

export function MineInfoCards() {
  const { membership, points } = MINE_INFO_CARDS

  const handleRechargeClick = () => {
    void Taro.navigateTo({ url: POINTS_RECHARGE_PAGE.path })
  }

  const handleMembershipClick = () => {
    void Taro.navigateTo({ url: MEMBERSHIP_CENTER_PAGE.path })
  }

  return (
    <View className='box-border flex w-full flex-row justify-between'>
      <InfoCard {...membership} onActionClick={handleMembershipClick} />
      <InfoCard {...points} onActionClick={handleRechargeClick} />
    </View>
  )
}
