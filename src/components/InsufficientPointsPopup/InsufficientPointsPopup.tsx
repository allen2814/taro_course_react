import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import {
  formatInsufficientPointsMessage,
  INSUFFICIENT_POINTS_POPUP,
} from '@/constants/insufficientPointsPopup'
import { POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

type InsufficientPointsPopupProps = {
  visible: boolean
  remainingPoints: number
  requiredPoints: number
  zIndex?: number
  onClose: () => void
  onRecharge?: () => void
}

export function InsufficientPointsPopup({
  visible,
  remainingPoints,
  requiredPoints,
  zIndex = 10010,
  onClose,
  onRecharge,
}: InsufficientPointsPopupProps) {
  const popup = INSUFFICIENT_POINTS_POPUP
  const message = formatInsufficientPointsMessage(remainingPoints, requiredPoints)

  if (!visible) {
    return null
  }

  const handleRecharge = () => {
    if (onRecharge) {
      onRecharge()
      return
    }

    onClose()
    void Taro.navigateTo({ url: POINTS_RECHARGE_PAGE.path })
  }

  return (
    <View
      className='fixed inset-0 box-border flex items-center justify-center px-[34px]'
      style={{ zIndex }}
    >
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative box-border flex flex-col items-center'
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          height: `${popup.height}px`,
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
        }}
      >
        <Image
          className='absolute block'
          style={{
            top: `${popup.closeTop}px`,
            right: `${popup.closeRight}px`,
            width: `${popup.closeIconSize}px`,
            height: `${popup.closeIconSize}px`,
          }}
          src={popup.closeIcon}
          mode='aspectFit'
          onClick={onClose}
        />

        <Text
          className='self-stretch text-center text-[15px] font-medium leading-normal text-[#f7f7f7]'
          style={{ marginTop: `${popup.titleTop}px` }}
        >
          {popup.title}
        </Text>

        <Text
          className='self-stretch text-center text-[13px] font-medium leading-normal'
          style={{ marginTop: `${popup.titleToMessageGap}px` }}
        >
          <Text className='text-[#f7f7f7]'>{message.prefix}</Text>
          <Text style={{ color: popup.highlightColor }}>{message.remaining}</Text>
          <Text className='text-[#f7f7f7]'>{message.middle}</Text>
          <Text style={{ color: popup.highlightColor }}>{message.required}</Text>
          <Text className='text-[#f7f7f7]'>{message.suffix}</Text>
        </Text>

        <View
          className='box-border flex flex-col items-center justify-center'
          style={{
            marginTop: `${popup.messageToRechargeGap}px`,
            width: `${popup.rechargeButtonWidth}px`,
            height: `${popup.rechargeButtonHeight}px`,
            borderRadius: `${popup.rechargeButtonRadius}px`,
            backgroundColor: popup.rechargeButtonBackground,
          }}
          onClick={handleRecharge}
        >
          <Text className='text-[14px] font-medium leading-normal text-[#ffffff]'>
            {popup.rechargeTitle}
          </Text>
          <Text className='self-stretch text-center text-[11px] font-normal leading-normal text-[#ffffff]'>
            {popup.rechargeSubtitle}
          </Text>
        </View>

        <Text
          className='text-center text-[13px] font-normal leading-normal text-[#f7f7f7] opacity-90'
          style={{ marginTop: `${popup.rechargeToCancelGap}px` }}
          onClick={onClose}
        >
          {popup.cancelLabel}
        </Text>
      </View>
    </View>
  )
}
