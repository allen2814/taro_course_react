import { Text, View } from '@tarojs/components'

import {
  CREATE_STORY_PREVIEW_STEP,
  type ComposeFilmConfirmMode,
} from '@/constants/createStoryPreview'

type ComposeFilmConfirmPopupProps = {
  visible: boolean
  mode: ComposeFilmConfirmMode
  onClose: () => void
  onConfirm: () => void
}

export function ComposeFilmConfirmPopup({
  visible,
  mode,
  onClose,
  onConfirm,
}: ComposeFilmConfirmPopupProps) {
  const popup = CREATE_STORY_PREVIEW_STEP.composeConfirmPopup
  const isRecompose = mode === 'recompose'
  const title = isRecompose ? popup.recomposeTitle : popup.initialTitle
  const confirmLabel = isRecompose ? popup.recomposeConfirmLabel : popup.initialConfirmLabel

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10001] box-border flex items-center justify-center px-[48px]'>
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
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
          paddingBottom: `${popup.paddingBottom}px`,
        }}
      >
        <Text className='self-stretch text-center text-[15px] font-medium leading-normal text-[#f7f7f7]'>
          {title}
        </Text>
        {isRecompose ? (
          <Text
            className='self-stretch text-center text-[13px] font-medium leading-normal text-[#f7f7f7]'
            style={{ marginTop: `${popup.titleToMessageGap}px` }}
          >
            {popup.recomposeMessage}
          </Text>
        ) : null}
        <View
          className='box-border flex w-full shrink-0 flex-row items-center'
          style={{
            marginTop: `${popup.messageToButtonsGap}px`,
            gap: `${popup.buttonGap}px`,
          }}
        >
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.cancelBackground,
            }}
            onClick={onClose}
          >
            <Text className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'>
              {popup.cancelLabel}
            </Text>
          </View>
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.confirmBackground,
            }}
            onClick={onConfirm}
          >
            <Text className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'>
              {confirmLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}
