import { Text, View } from '@tarojs/components'
import { useMemo, useState } from 'react'

import { PointsDetailList } from '@/components/PointsDetailList/PointsDetailList'
import { ScrollFadeList } from '@/components/ScrollFadeList/ScrollFadeList'
import {
  filterPointsDetailRecords,
  getPointsDetailFadeBottomOffset,
  getPointsDetailListScrollInset,
  POINTS_DETAIL_POPUP,
  type PointsDetailFilterId,
} from '@/constants/pointsDetailPopup'

type PointsDetailPopupProps = {
  visible: boolean
  onClose: () => void
  onBuyPoints?: () => void
  onOpenMembership?: () => void
}

function BreakdownItem({ label, value }: { label: string; value: number }) {
  return (
    <>
      <Text className='text-[11px] font-normal leading-normal text-[#8d8c91]'>{label}</Text>
      <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>{value}</Text>
    </>
  )
}

export function PointsDetailPopup({
  visible,
  onClose,
  onBuyPoints,
  onOpenMembership,
}: PointsDetailPopupProps) {
  const [activeFilterId, setActiveFilterId] = useState<PointsDetailFilterId>('all')

  const {
    width,
    height,
    background,
    borderRadiusTop,
    paddingTop,
    paddingX,
    titleToBalanceGap,
    balanceToBreakdownGap,
    breakdownToFilterGap,
    filterGap,
    filterPaddingX,
    filterPaddingY,
    filterRadius,
    filterActiveBackground,
    filterInactiveBackground,
    filterToListGap,
    footerBottom,
    primaryButtonWidth,
    primaryButtonHeight,
    primaryButtonRadius,
    primaryButtonBackground,
    primaryToSecondaryGap,
    fadeHeight,
    balance,
    filters,
    records,
  } = POINTS_DETAIL_POPUP

  const listBottomInset = getPointsDetailListScrollInset()
  const fadeBottomOffset = getPointsDetailFadeBottomOffset()

  const filteredRecords = useMemo(
    () => filterPointsDetailRecords(records, activeFilterId),
    [activeFilterId, records],
  )

  if (!visible) {
    return null
  }

  const handleClose = () => {
    setActiveFilterId('all')
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[9999] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={handleClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col overflow-hidden'
        style={{
          width: `${width}px`,
          height: `${height}px`,
          backgroundColor: background,
          borderTopLeftRadius: `${borderRadiusTop}px`,
          borderTopRightRadius: `${borderRadiusTop}px`,
          paddingTop: `${paddingTop}px`,
          paddingLeft: `${paddingX}px`,
          paddingRight: `${paddingX}px`,
        }}
      >
        <View className='box-border shrink-0'>
          <View className='box-border flex flex-col'>
            <Text className='block text-[13px] font-normal leading-normal text-[#f7f7f7]'>我的积分余额</Text>
            <Text
              className='block text-[27px] font-bold leading-normal text-[#f7f7f7]'
              style={{ marginTop: `${titleToBalanceGap}px` }}
            >
              {balance.total}
            </Text>
          </View>
          <View
            className='box-border flex flex-row flex-wrap items-center'
            style={{ marginTop: `${balanceToBreakdownGap}px`, gap: '4px 6px' }}
          >
            <BreakdownItem label='订阅积分 ' value={balance.subscription} />
            <Text className='text-[13px] font-normal leading-normal text-[#636366]'>|</Text>
            <BreakdownItem label='充值积分 ' value={balance.recharge} />
            <Text className='text-[13px] font-normal leading-normal text-[#636366]'>|</Text>
            <BreakdownItem label='赠送积分 ' value={balance.gift} />
          </View>

          <View
            className='box-border flex flex-row items-center'
            style={{ marginTop: `${breakdownToFilterGap}px`, gap: `${filterGap}px` }}
          >
            {filters.map((filter) => {
              const isActive = filter.id === activeFilterId
              return (
                <View
                  key={filter.id}
                  className='box-border flex shrink-0 flex-row items-center'
                  style={{
                    padding: `${filterPaddingY}px ${filterPaddingX}px`,
                    borderRadius: `${filterRadius}px`,
                    backgroundColor: isActive ? filterActiveBackground : filterInactiveBackground,
                  }}
                  onClick={() => setActiveFilterId(filter.id)}
                >
                  <Text
                    className={`text-[13px] leading-normal ${isActive ? 'font-bold text-[#f7f7f7]' : 'font-medium text-[#d0d0d0]'}`}
                  >
                    {filter.label}
                  </Text>
                </View>
              )
            })}
          </View>
        </View>

        <ScrollFadeList
          fadeColor={background}
          fadeHeight={fadeHeight}
          fadeBottomOffset={fadeBottomOffset}
          bottomInset={listBottomInset}
          style={{ marginTop: `${filterToListGap}px` }}
        >
          <PointsDetailList items={filteredRecords} />
        </ScrollFadeList>

        <View
          className='pointer-events-none absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
          style={{
            paddingLeft: `${paddingX}px`,
            paddingRight: `${paddingX}px`,
            paddingBottom: `${footerBottom}px`,
          }}
        >
          <View
            className='pointer-events-auto box-border flex items-center justify-center'
            style={{
              width: `${primaryButtonWidth}px`,
              height: `${primaryButtonHeight}px`,
              borderRadius: `${primaryButtonRadius}px`,
              backgroundColor: primaryButtonBackground,
            }}
            onClick={onOpenMembership}
          >
            <Text className='text-[14px] font-medium leading-[18px] text-[#ffffff]'>开会员得积分</Text>
          </View>
          <Text
            className='pointer-events-auto text-[13px] font-normal leading-normal text-[#f7f7f7] opacity-90'
            style={{ marginTop: `${primaryToSecondaryGap}px` }}
            onClick={onBuyPoints}
          >
            购买积分
          </Text>
        </View>
      </View>
    </View>
  )
}
