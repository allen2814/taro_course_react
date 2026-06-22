import { Image, Text, View } from '@tarojs/components'

import { POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

type PointsBalancePanelProps = {
  onArrowClick?: () => void
}

function BreakdownItem({ label, value }: { label: string; value: number }) {
  return (
    <>
      <Text className='text-[11px] font-normal leading-normal text-[#8d8c91]'>{label}</Text>
      <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>{value}</Text>
    </>
  )
}

export function PointsBalancePanel({ onArrowClick }: PointsBalancePanelProps) {
  const {
    panelWidth,
    panelHeight,
    panelBackground,
    panelPaddingTop,
    panelPaddingBottom,
    panelPaddingLeft,
    titleToBalanceGap,
    balanceToBreakdownGap,
    arrowIcon,
    arrowSize,
    arrowGap,
    balance,
  } = POINTS_RECHARGE_PAGE

  return (
    <View
      className='relative box-border overflow-hidden'
      style={{
        width: `${panelWidth}px`,
        height: `${panelHeight}px`,
      }}
    >
      <Image
        className='absolute left-0 top-0 z-0 block h-full w-full'
        src={panelBackground}
        mode='aspectFill'
      />
      <View
        className='relative z-1 box-border flex h-full flex-col'
        style={{
          paddingTop: `${panelPaddingTop}px`,
          paddingBottom: `${panelPaddingBottom}px`,
          paddingLeft: `${panelPaddingLeft}px`,
        }}
      >
        <Text className='text-[13px] font-normal leading-normal text-[#f7f7f7]'>我的积分</Text>
        <View
          className='box-border flex flex-row items-center'
          style={{ marginTop: `${titleToBalanceGap}px` }}
        >
          <Text className='text-[27px] font-bold leading-normal text-[#f7f7f7]'>{balance.total}</Text>
          <View
            className='box-border flex items-center justify-center'
            style={{ marginLeft: `${arrowGap}px` }}
            onClick={onArrowClick}
          >
            <Image
              className='block'
              style={{ width: `${arrowSize}px`, height: `${arrowSize}px` }}
              src={arrowIcon}
              mode='aspectFit'
            />
          </View>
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
      </View>
    </View>
  )
}
