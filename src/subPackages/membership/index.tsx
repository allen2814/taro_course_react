import { View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { MembershipBenefitsSection } from '@/components/MembershipBenefitsSection/MembershipBenefitsSection'
import { MembershipEstimateNoticeSheet } from '@/components/MembershipEstimateNoticeSheet/MembershipEstimateNoticeSheet'
import { MembershipPlanPanel } from '@/components/MembershipPlanPanel/MembershipPlanPanel'
import { MembershipTierTabs } from '@/components/MembershipTierTabs/MembershipTierTabs'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import {
  MEMBERSHIP_CENTER_PAGE,
  type MembershipPlanId,
  type MembershipTierKey,
} from '@/constants/membershipCenter'

export default function MembershipCenterPage() {
  const [activeTierId, setActiveTierId] = useState<MembershipTierKey>('basic')
  const [activePlanId, setActivePlanId] = useState<MembershipPlanId>('yearly')
  const [agreed, setAgreed] = useState(false)
  const [estimateNoticeVisible, setEstimateNoticeVisible] = useState(false)

  const {
    title,
    backgroundImage,
    paddingX,
    headerToTabsGap,
    benefitsToPanelGap,
    tiers,
  } = MEMBERSHIP_CENTER_PAGE

  const activeTier = useMemo(
    () => tiers.find((tier) => tier.id === activeTierId) ?? tiers[0],
    [activeTierId, tiers],
  )

  const handleTierChange = (tierId: MembershipTierKey) => {
    setActiveTierId(tierId)
    setActivePlanId('yearly')
  }

  const handleSubscribe = () => {
    setEstimateNoticeVisible(true)
  }

  const handleConfirmEstimateNotice = () => {
    void Taro.showToast({ title: '开通会员即将上线', icon: 'none' })
  }

  return (
    <SecondaryPageLayout
      title={title}
      backgroundImage={backgroundImage}
      headerToContentGap={headerToTabsGap}
    >
      <View className='box-border flex h-[calc(100vh-120px)] w-full flex-col'>
        <View
          className='box-border w-full shrink-0'
          style={{ paddingLeft: `${paddingX}px`, paddingRight: `${paddingX}px` }}
        >
          <MembershipTierTabs tiers={tiers} activeTierId={activeTierId} onChange={handleTierChange} />
          <MembershipBenefitsSection tier={activeTier} />
        </View>

        <View
          className='box-border mt-auto flex w-full justify-center'
          style={{ marginTop: `${benefitsToPanelGap}px` }}
        >
          <MembershipPlanPanel
            plans={activeTier.plans}
            activePlanId={activePlanId}
            agreed={agreed}
            onPlanChange={setActivePlanId}
            onAgreeChange={setAgreed}
            onSubscribe={handleSubscribe}
          />
        </View>
      </View>

      <MembershipEstimateNoticeSheet
        visible={estimateNoticeVisible}
        onClose={() => setEstimateNoticeVisible(false)}
        onConfirm={handleConfirmEstimateNotice}
      />
    </SecondaryPageLayout>
  )
}
