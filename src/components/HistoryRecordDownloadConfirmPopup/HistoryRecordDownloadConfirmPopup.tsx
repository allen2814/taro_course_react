import { Text, View } from '@tarojs/components'

import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'

type HistoryRecordDownloadConfirmPopupProps = {
  visible: boolean
  zIndex?: number
  title?: string
  message?: string
  cancelLabel?: string
  confirmLabel?: string
  onClose: () => void
  onConfirm: () => void
}

export function HistoryRecordDownloadConfirmPopup({
  visible,
  zIndex = 10005,
  title,
  message,
  cancelLabel,
  confirmLabel,
  onClose,
  onConfirm,
}: HistoryRecordDownloadConfirmPopupProps) {
  const popup = STORYBOARD_EDITOR_PAGE.historyRecordSheet.downloadConfirmPopup
  const resolvedTitle = title ?? popup.title
  const resolvedMessage = message ?? popup.message
  const resolvedCancelLabel = cancelLabel ?? '取消'
  const resolvedConfirmLabel = confirmLabel ?? '确定'

  if (!visible) {
    return null
  }

  return (
    <View
      className='fixed inset-0 box-border flex items-center justify-center px-[48px]'
      style={{ zIndex }}
    >
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex flex-col items-start overflow-hidden'
        catchMove
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          height: `${popup.height}px`,
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
        }}
      >
        <Text
          className='w-full text-center text-[17px] font-medium leading-normal text-[#2c2c3c]'
          style={{ paddingTop: `${popup.paddingTop}px` }}
        >
          {resolvedTitle}
        </Text>
        <Text
          className='w-full text-center text-[13px] font-normal leading-[18.2px] text-[#74788a]'
          style={{ marginTop: `${popup.titleToMessageGap}px` }}
        >
          {resolvedMessage}
        </Text>
        <View
          className='box-border flex w-full flex-row items-center'
          style={{ marginTop: `${popup.messageToButtonsGap}px` }}
        >
          <View
            className='box-border flex items-center justify-center'
            style={{
              width: `${popup.buttonWidth}px`,
              height: `${popup.buttonHeight}px`,
            }}
            onClick={onClose}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#2c2c3c]'>{resolvedCancelLabel}</Text>
          </View>
          <View
            className='box-border flex items-center justify-center'
            style={{
              width: `${popup.buttonWidth}px`,
              height: `${popup.buttonHeight}px`,
            }}
            onClick={onConfirm}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#516893]'>{resolvedConfirmLabel}</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
