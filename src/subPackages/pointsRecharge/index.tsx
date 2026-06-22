import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { PointsBalancePanel } from '@/components/PointsBalancePanel/PointsBalancePanel'
import { PointsRechargeTiers } from '@/components/PointsRechargeTiers/PointsRechargeTiers'
import { PointsUsageSection } from '@/components/PointsUsageSection/PointsUsageSection'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { WEBVIEW_PAGE } from '@/constants/pageHeader'
import { formatRechargePrice, POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

function openPaymentAgreement(url: string) {
  void Taro.navigateTo({
    url: `${WEBVIEW_PAGE.path}?url=${encodeURIComponent(url)}`,
  })
}

export default function PointsRechargePage() {
  const [activeTierId, setActiveTierId] = useState(POINTS_RECHARGE_PAGE.tiers[0].id)
  const [agreed, setAgreed] = useState(false)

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
    void Taro.showToast({ title: '积分明细即将上线', icon: 'none' })
  }

  const handleBuy = () => {
    if (!agreed) {
      void Taro.showToast({ title: '请先阅读并同意相关协议', icon: 'none' })
      return
    }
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

        <View
          className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
          style={{
            paddingLeft: `${paddingX}px`,
            paddingRight: `${paddingX}px`,
            paddingBottom: `${footerBottom}px`,
          }}
        >
          <View
            className='box-border flex items-center justify-center'
            style={{
              width: `${buyButtonWidth}px`,
              height: `${buyButtonHeight}px`,
              borderRadius: `${buyButtonRadius}px`,
              backgroundColor: buyBackground,
            }}
            onClick={handleBuy}
          >
            <Text className='text-[14px] font-medium leading-normal text-[#ffffff]'>
              立即购买 ¥{formatRechargePrice(activeTier.price)}
            </Text>
          </View>

          <View
            className='box-border flex w-full flex-row items-start justify-center'
            style={{ marginTop: `${buyToAgreementGap}px` }}
          >
            <View
              className='box-border flex shrink-0 items-center justify-center'
              style={{
                width: `${checkboxSize}px`,
                height: `${agreementLineHeight}px`,
              }}
              onClick={() => setAgreed((prev) => !prev)}
            >
              <Image
                className='block'
                style={{ width: `${checkboxSize}px`, height: `${checkboxSize}px` }}
                src={agreed ? checkboxChecked : checkboxUnchecked}
                mode='aspectFit'
              />
            </View>
            <Text className='ml-[8px] text-[13px] font-normal leading-[18.82px]'>
              <Text className='text-[#a6a7af]'>我已阅读并同意</Text>
              <Text
                className='text-[#6366f1]'
                onClick={() => openPaymentAgreement(paymentAgreementUrl)}
              >
                《兔U付费协议》
              </Text>
            </Text>
          </View>
        </View>
      </View>
    </SecondaryPageLayout>
  )
}
