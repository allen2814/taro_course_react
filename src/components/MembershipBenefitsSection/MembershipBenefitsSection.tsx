import { Image, Text, View } from '@tarojs/components'

import { getMembershipBenefits, MEMBERSHIP_CENTER_PAGE, type MembershipTier } from '@/constants/membershipCenter'

type MembershipBenefitsSectionProps = {
  tier: MembershipTier
}

export function MembershipBenefitsSection({ tier }: MembershipBenefitsSectionProps) {
  const {
    tabsToPointsGap,
    pointsToBenefitsGap,
    benefitGap,
    starIcon,
    checkIcon,
    infoIcon,
    starSize,
    benefitIconSize,
  } = MEMBERSHIP_CENTER_PAGE

  const benefits = getMembershipBenefits(tier)

  return (
    <View className='box-border w-full'>
      <View
        className='box-border flex flex-row items-center'
        style={{ marginTop: `${tabsToPointsGap}px` }}
      >
        <Image
          className='block shrink-0'
          style={{ width: `${starSize}px`, height: `${starSize}px` }}
          src={starIcon}
          mode='aspectFit'
        />
        <Text
          className='text-[35px] font-bold leading-none text-[#f7f7f7]'
          style={{ marginLeft: '6px' }}
        >
          {tier.pointsPerMonth}
        </Text>
        <Text
          className='text-[13px] font-normal leading-normal text-[#8d8c91]'
          style={{ marginLeft: '6px' }}
        >
          积分/月
        </Text>
      </View>

      <View className='box-border w-full' style={{ marginTop: `${pointsToBenefitsGap}px` }}>
        {benefits.map((benefit, index) => (
          <View
            key={benefit}
            className='box-border flex w-full flex-row items-center'
            style={index > 0 ? { marginTop: `${benefitGap}px` } : undefined}
          >
            <Image
              className='block shrink-0'
              style={{ width: `${benefitIconSize}px`, height: `${benefitIconSize}px` }}
              src={checkIcon}
              mode='aspectFit'
            />
            <View className='box-border flex flex-row items-center' style={{ marginLeft: '8px', gap: '8px' }}>
              <Text className='text-[13px] font-normal leading-normal text-[#f7f7f7]'>{benefit}</Text>
              <Image
                className='block shrink-0'
                style={{ width: `${benefitIconSize}px`, height: `${benefitIconSize}px` }}
                src={infoIcon}
                mode='aspectFit'
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}
