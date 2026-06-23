import { Image, Text, View } from '@tarojs/components'

import {
  MEMBERSHIP_CENTER_PAGE,
  type MembershipTier,
  type MembershipTierKey,
} from '@/constants/membershipCenter'

type MembershipTierTabsProps = {
  tiers: readonly MembershipTier[]
  activeTierId: MembershipTierKey
  onChange: (tierId: MembershipTierKey) => void
}

export function MembershipTierTabs({ tiers, activeTierId, onChange }: MembershipTierTabsProps) {
  const {
    tabActivePaddingY,
    tabActivePaddingX,
    tabActiveRadius,
    tabActiveBackground,
    tabInactiveWidth,
  } = MEMBERSHIP_CENTER_PAGE

  return (
    <View className='box-border flex w-full flex-row items-center justify-center'>
      {tiers.map((tier) => {
        const isActive = tier.id === activeTierId
        return (
          <View
            key={tier.id}
            className='box-border flex shrink-0 flex-row items-center justify-center'
            style={
              isActive
                ? {
                    padding: `${tabActivePaddingY}px ${tabActivePaddingX}px`,
                    borderRadius: `${tabActiveRadius}px`,
                    backgroundColor: tabActiveBackground,
                  }
                : { width: `${tabInactiveWidth}px` }
            }
            onClick={() => onChange(tier.id)}
          >
            <Text
              className={`text-center text-[15px] leading-normal ${isActive ? 'font-medium text-[#f7f7f7]' : 'font-normal text-[#d0d0d0]'}`}
            >
              {tier.label}
            </Text>
          </View>
        )
      })}
    </View>
  )
}
