import { Text, View } from '@tarojs/components'

import { MEMBERSHIP_CENTER_PAGE } from '@/constants/membershipCenter'

type MembershipEstimateNoticeSheetProps = {
  visible: boolean
  onClose: () => void
  onConfirm?: () => void
}

export function MembershipEstimateNoticeSheet({
  visible,
  onClose,
  onConfirm,
}: MembershipEstimateNoticeSheetProps) {
  const sheet = MEMBERSHIP_CENTER_PAGE.estimateNoticeSheet

  if (!visible) {
    return null
  }

  const handleConfirm = () => {
    onConfirm?.()
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        catchMove
      >
        <View
          className='box-border flex w-full flex-col items-center'
          style={{
            width: `${sheet.width}px`,
            maxWidth: '100%',
            height: `${sheet.height}px`,
            paddingTop: `${sheet.paddingTop}px`,
            borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
            borderTopRightRadius: `${sheet.borderRadiusTop}px`,
            backgroundColor: sheet.background,
          }}
        >
          <Text className='w-full text-center text-[17px] font-bold leading-normal text-[#f7f7f7] opacity-90'>
            {sheet.title}
          </Text>

          <Text
            className='text-center text-[13px] font-normal leading-normal text-[#d0d0d0] opacity-90'
            style={{
              width: `${sheet.contentWidth}px`,
              marginTop: `${sheet.titleToDescriptionGap}px`,
            }}
          >
            {sheet.description}
          </Text>

          <View
            className='box-border flex items-center justify-center'
            style={{
              marginTop: `${sheet.descriptionToButtonGap}px`,
              width: `${sheet.buttonWidth}px`,
              height: `${sheet.buttonHeight}px`,
              borderRadius: `${sheet.buttonRadius}px`,
              backgroundColor: sheet.buttonBackground,
            }}
            onClick={handleConfirm}
          >
            <Text className='text-[14px] font-medium leading-[18px] text-[#ffffff]'>
              {sheet.confirmLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}
