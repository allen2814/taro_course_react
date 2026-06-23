import { ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { PaymentFooter } from '@/components/PaymentFooter/PaymentFooter'
import { PointsBalancePanel } from '@/components/PointsBalancePanel/PointsBalancePanel'
import { PointsDetailPopup } from '@/components/PointsDetailPopup/PointsDetailPopup'
import { PointsRechargeTiers } from '@/components/PointsRechargeTiers/PointsRechargeTiers'
import { PointsUsageSection } from '@/components/PointsUsageSection/PointsUsageSection'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { MEMBERSHIP_CENTER_PAGE } from '@/constants/membershipCenter'
import { formatRechargePrice, POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

export default function PointsRechargePage() {
  const [activeTierId, setActiveTierId] = useState(POINTS_RECHARGE_PAGE.tiers[0].id)
  const [agreed, setAgreed] = useState(false)
  const [detailVisible, setDetailVisible] = useState(false)

  const {
    title,
    background,
    paddingX,
    headerToPanelGap,
    panelToSectionGap,
    sectionTitleToTiersGap,
    tiersToUsageGap,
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
    tiers,
  } = POINTS_RECHARGE_PAGE

  const activeTier = useMemo(
    () => tiers.find((tier) => tier.id === activeTierId) ?? tiers[0],
    [activeTierId, tiers],
  )

  const handleArrowClick = () => {
    setDetailVisible(true)
  }

  const handleOpenMembership = () => {
    setDetailVisible(false)
    void Taro.navigateTo({ url: MEMBERSHIP_CENTER_PAGE.path })
  }

  const handleBuy = () => {
    void Taro.showToast({
      title: `购买 ${activeTier.points} 积分`,
      icon: 'none',
    })
  }

  const footerHeight = buyButtonHeight + buyToAgreementGap + agreementLineHeight + footerBottom

  return (
    <SecondaryPageLayout
      title={title}
      backgroundColor={background}
      headerToContentGap={headerToPanelGap}
    >
      <View className='relative box-border h-[calc(100vh-120px)] w-full'>
        <ScrollView
          scrollY
          className='box-border w-full'
          style={{ height: `calc(100% - ${footerHeight}px)` }}
        >
          <View
            className='box-border w-full'
            style={{
              paddingLeft: `${paddingX}px`,
              paddingRight: `${paddingX}px`,
              paddingBottom: '24px',
            }}
          >
            <PointsBalancePanel onArrowClick={handleArrowClick} />

            <View style={{ marginTop: `${panelToSectionGap}px` }}>
              <View className='box-border flex w-full flex-row items-center'>
                <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>选择充值数额</Text>
                <Text
                  className='text-[13px] font-normal leading-normal text-[#d0d0d0]'
                  style={{ marginLeft: '10px' }}
                >
                  积分有效期1年
                </Text>
              </View>
              <View style={{ marginTop: `${sectionTitleToTiersGap}px` }}>
                <PointsRechargeTiers
                  tiers={tiers}
                  activeTierId={activeTierId}
                  onTierChange={setActiveTierId}
                />
              </View>
            </View>

            <View style={{ marginTop: `${tiersToUsageGap}px` }}>
              <PointsUsageSection />
            </View>
          </View>
        </ScrollView>

        <View className='absolute bottom-0 left-0 box-border w-full'>
          <PaymentFooter
            buttonLabel={`立即购买 ¥${formatRechargePrice(activeTier.price)}`}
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
            onAgreeChange={setAgreed}
            onPay={handleBuy}
          />
        </View>
      </View>
      <PointsDetailPopup
        visible={detailVisible}
        onClose={() => setDetailVisible(false)}
        onBuyPoints={() => setDetailVisible(false)}
        onOpenMembership={handleOpenMembership}
      />
    </SecondaryPageLayout>
  )
}
