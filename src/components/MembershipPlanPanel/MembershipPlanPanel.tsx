import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { PaymentFooter } from '@/components/PaymentFooter/PaymentFooter'
import {
  formatMembershipPrice,
  MEMBERSHIP_CENTER_PAGE,
  type MembershipPlan,
  type MembershipPlanId,
} from '@/constants/membershipCenter'
import { POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

type MembershipPlanPanelProps = {
  plans: readonly MembershipPlan[]
  activePlanId: MembershipPlanId
  agreed: boolean
  onPlanChange: (planId: MembershipPlanId) => void
  onAgreeChange: (agreed: boolean) => void
  onSubscribe: () => void
}

function MembershipPlanCard({
  plan,
  selected,
  onSelect,
}: {
  plan: MembershipPlan
  selected: boolean
  onSelect: () => void
}) {
  const {
    planPaddingY,
    planPaddingX,
    planRadius,
    planBorderWidth,
    planBorderColor,
    planActiveBackground,
    bestValuePaddingY,
    bestValuePaddingX,
    bestValueRadius,
    bestValueBackground,
    bestValueGap,
  } = MEMBERSHIP_CENTER_PAGE

  const textColor = selected ? '#f7f7f7' : '#2c2c3c'

  return (
    <View
      className='box-border flex w-full flex-row items-center justify-between self-stretch'
      style={{
        padding: `${planPaddingY}px ${planPaddingX}px`,
        borderRadius: `${planRadius}px`,
        backgroundColor: selected ? planActiveBackground : 'transparent',
        borderWidth: selected ? '0' : `${planBorderWidth}px`,
        borderStyle: 'solid',
        borderColor: planBorderColor,
      }}
      onClick={onSelect}
    >
      <View className='box-border flex min-w-0 flex-row items-center'>
        <Text className='text-[15px] font-medium leading-normal' style={{ color: textColor }}>
          {plan.label}
        </Text>
        {plan.showBestValue ? (
          <View
            className='box-border flex shrink-0 flex-row items-start'
            style={{
              marginLeft: `${bestValueGap}px`,
              padding: `${bestValuePaddingY}px ${bestValuePaddingX}px`,
              borderRadius: `${bestValueRadius}px`,
              backgroundColor: bestValueBackground,
            }}
          >
            <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>超值首选</Text>
          </View>
        ) : null}
      </View>

      <View className='box-border flex shrink-0 flex-row items-baseline'>
        <Text className='text-[13px] font-normal leading-normal' style={{ color: textColor }}>
          ¥
        </Text>
        <Text className='text-[25px] font-bold leading-normal' style={{ color: textColor }}>
          {formatMembershipPrice(plan.price)}
        </Text>
        <Text
          className='text-[13px] font-normal leading-normal'
          style={{ color: textColor, marginLeft: '6px' }}
        >
          ¥{formatMembershipPrice(plan.monthlyPrice)}/月
        </Text>
      </View>
    </View>
  )
}

export function MembershipPlanPanel({
  plans,
  activePlanId,
  agreed,
  onPlanChange,
  onAgreeChange,
  onSubscribe,
}: MembershipPlanPanelProps) {
  const {
    panelWidth,
    panelHeight,
    panelRadius,
    panelBackground,
    panelPaddingTop,
    panelTitleToPlansGap,
    planGap,
    plansToBuyPointsGap,
    buyPointsArrowGap,
    chevronIcon,
    chevronSize,
    paddingX,
    footerBottom,
    buyToAgreementGap,
    buyButtonWidth,
    buyButtonHeight,
    buyButtonRadius,
    buyBackground,
    checkboxUnchecked,
    checkboxChecked,
    checkboxSize,
    agreementLineHeight,
    paymentAgreementUrl,
  } = MEMBERSHIP_CENTER_PAGE

  const handleBuyPoints = () => {
    void Taro.navigateTo({ url: POINTS_RECHARGE_PAGE.path })
  }

  return (
    <View
      className='box-border flex w-full flex-col'
      style={{
        width: `${panelWidth}px`,
        minHeight: `${panelHeight}px`,
        borderTopLeftRadius: `${panelRadius}px`,
        borderTopRightRadius: `${panelRadius}px`,
        backgroundColor: panelBackground,
      }}
    >
      <View className='box-border flex w-full flex-1 flex-col px-[16px]' style={{ paddingTop: `${panelPaddingTop}px` }}>
        <Text className='text-[15px] font-medium leading-normal text-[#2c2c3c]'>订阅方案</Text>

        <View className='box-border w-full' style={{ marginTop: `${panelTitleToPlansGap}px` }}>
          {plans.map((plan, index) => (
            <View
              key={plan.id}
              className='box-border w-full'
              style={index > 0 ? { marginTop: `${planGap}px` } : undefined}
            >
              <MembershipPlanCard
                plan={plan}
                selected={plan.id === activePlanId}
                onSelect={() => onPlanChange(plan.id)}
              />
            </View>
          ))}
        </View>

        <View
          className='box-border flex w-full flex-row items-center justify-center'
          style={{ marginTop: `${plansToBuyPointsGap}px` }}
          onClick={handleBuyPoints}
        >
          <Text className='text-[13px] font-normal leading-normal text-[#a6a7af]'>或单独购买积分</Text>
          <Image
            className='block'
            style={{
              width: `${chevronSize}px`,
              height: `${chevronSize}px`,
              marginLeft: `${buyPointsArrowGap}px`,
            }}
            src={chevronIcon}
            mode='aspectFit'
          />
        </View>
      </View>

      <PaymentFooter
        buttonLabel='立即开通'
        agreed={agreed}
        checkboxUnchecked={checkboxUnchecked}
        checkboxChecked={checkboxChecked}
        checkboxSize={checkboxSize}
        agreementLineHeight={agreementLineHeight}
        agreements={[{ label: '《兔U付费协议》', url: paymentAgreementUrl }]}
        footerBottom={footerBottom}
        buyToAgreementGap={buyToAgreementGap}
        buyButtonWidth={buyButtonWidth}
        buyButtonHeight={buyButtonHeight}
        buyButtonRadius={buyButtonRadius}
        buyBackground={buyBackground}
        paddingX={paddingX}
        onAgreeChange={onAgreeChange}
        onPay={onSubscribe}
      />
    </View>
  )
}
