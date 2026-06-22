import { Text, View } from '@tarojs/components'

import {
  formatRechargePrice,
  POINTS_RECHARGE_PAGE,
  type PointsRechargeTier,
} from '@/constants/pointsRecharge'

type PointsRechargeTiersProps = {
  tiers: readonly PointsRechargeTier[]
  activeTierId: string
  onTierChange: (tierId: string) => void
}

export function PointsRechargeTiers({ tiers, activeTierId, onTierChange }: PointsRechargeTiersProps) {
  const {
    tierWidth,
    tierHeight,
    tierGap,
    tierRadius,
    tierActiveBackground,
    tierActiveBorder,
    tierInactiveBackground,
  } = POINTS_RECHARGE_PAGE

  return (
    <View
      className='box-border flex w-full flex-row flex-wrap'
      style={{ gap: `${tierGap}px` }}
    >
      {tiers.map((tier) => {
        const isActive = tier.id === activeTierId
        return (
          <View
            key={tier.id}
            className='box-border flex flex-col items-center justify-center'
            style={{
              width: `${tierWidth}px`,
              height: `${tierHeight}px`,
              borderRadius: `${tierRadius}px`,
              backgroundColor: isActive ? tierActiveBackground : tierInactiveBackground,
              borderWidth: isActive ? '1px' : '0',
              borderStyle: 'solid',
              borderColor: isActive ? tierActiveBorder : 'transparent',
              paddingRight: '12px',
              paddingLeft: '12px',
            }}
            onClick={() => onTierChange(tier.id)}
          >
            <Text className='text-center text-[13px] font-normal leading-normal text-[#d0d0d0]'>
              {tier.points}积分
            </Text>
            <View className='mt-[4px] box-border flex flex-row items-baseline justify-center'>
              <Text className='text-[13px] font-normal leading-normal text-[#f7f7f7]'>¥</Text>
              <Text className='text-[19px] font-bold leading-normal text-[#f7f7f7]'>
                {formatRechargePrice(tier.price)}
              </Text>
            </View>
          </View>
        )
      })}
    </View>
  )
}
