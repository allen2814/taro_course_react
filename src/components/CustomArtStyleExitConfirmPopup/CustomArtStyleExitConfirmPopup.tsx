import { Text, View } from '@tarojs/components'

import { CUSTOM_ART_STYLE_PAGE } from '@/constants/customArtStyle'

type CustomArtStyleExitConfirmPopupProps = {
  visible: boolean
  onDiscard: () => void
  onSave: () => void
}

export function CustomArtStyleExitConfirmPopup({
  visible,
  onDiscard,
  onSave,
}: CustomArtStyleExitConfirmPopupProps) {
  const popup = CUSTOM_ART_STYLE_PAGE.exitConfirmPopup

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10001] box-border flex items-center justify-center px-[48px]'>
      <View className='absolute inset-0 bg-black/50' catchMove />
      <View
        className='relative z-[1] box-border flex w-full flex-col items-center'
        catchMove
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          minHeight: `${popup.minHeight}px`,
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
          padding: `${popup.paddingY}px ${popup.paddingX}px`,
        }}
      >
        <Text className='self-stretch text-center text-[15px] font-medium leading-normal text-[#f7f7f7]'>
          {popup.title}
        </Text>
        <Text
          className='self-stretch text-center text-[13px] font-normal leading-normal text-[#d0d0d0]'
          style={{ marginTop: '8px' }}
        >
          {popup.description}
        </Text>
        <View
          className='box-border flex w-full shrink-0 flex-row items-center justify-between'
          style={{ marginTop: '20px', gap: `${popup.buttonGap}px` }}
        >
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              paddingLeft: '16px',
              paddingRight: '16px',
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.discardBackground,
            }}
            onClick={onDiscard}
          >
            <Text className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'>
              {popup.discardLabel}
            </Text>
          </View>
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              paddingLeft: '16px',
              paddingRight: '16px',
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.saveBackground,
            }}
            onClick={onSave}
          >
            <Text className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'>
              {popup.saveLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}
