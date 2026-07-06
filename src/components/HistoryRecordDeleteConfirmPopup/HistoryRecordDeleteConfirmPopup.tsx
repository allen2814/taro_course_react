import { Text, View } from '@tarojs/components'

import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'
import { getHistoryRecordDeleteTitle } from '@/utils/historyRecordMedia'

type HistoryRecordDeleteConfirmPopupProps = {
  visible: boolean
  count: number
  title?: string
  description?: string
  onClose: () => void
  onConfirm: () => void
}

export function HistoryRecordDeleteConfirmPopup({
  visible,
  count,
  title,
  description,
  onClose,
  onConfirm,
}: HistoryRecordDeleteConfirmPopupProps) {
  const popup = STORYBOARD_EDITOR_PAGE.historyRecordSheet.deleteConfirmPopup
  const resolvedTitle = title ?? getHistoryRecordDeleteTitle(count)
  const resolvedDescription = description ?? popup.description

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10005] box-border flex items-center justify-center px-[48px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex w-full flex-col items-center'
        catchMove
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
          paddingTop: `${popup.paddingTop}px`,
          paddingBottom: `${popup.paddingBottom}px`,
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
        }}
      >
        <Text className='self-stretch text-center text-[17px] font-medium leading-normal text-[#f7f7f7]'>
          {resolvedTitle}
        </Text>
        <Text
          className='self-stretch text-center text-[13px] font-normal leading-normal text-[#d0d0d0]'
          style={{ marginTop: `${popup.titleToMessageGap}px` }}
        >
          {resolvedDescription}
        </Text>
        <View
          className='box-border flex w-full shrink-0 flex-row items-center justify-between'
          style={{ marginTop: `${popup.messageToButtonsGap}px`, gap: `${popup.buttonGap}px` }}
        >
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              paddingLeft: '16px',
              paddingRight: '16px',
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.cancelBackground,
            }}
            onClick={onClose}
          >
            <Text className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'>
              取消
            </Text>
          </View>
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              paddingLeft: '16px',
              paddingRight: '16px',
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.confirmBackground,
            }}
            onClick={onConfirm}
          >
            <Text className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'>
              确定
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}
