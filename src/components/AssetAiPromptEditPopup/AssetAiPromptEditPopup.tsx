import { Image, Text, Textarea, View } from '@tarojs/components'

import { ASSET_AI_GENERATE_PAGE } from '@/constants/assetAiGenerate'

type AssetAiPromptEditPopupProps = {
  visible: boolean
  value: string
  placeholder: string
  title: string
  consumeLabel: string
  generateLabel: string
  generatePoints: number
  onClose: () => void
  onChange: (value: string) => void
  onGenerate: () => void
}

export function AssetAiPromptEditPopup({
  visible,
  value,
  placeholder,
  title,
  consumeLabel,
  generateLabel,
  generatePoints,
  onClose,
  onChange,
  onGenerate,
}: AssetAiPromptEditPopupProps) {
  const popup = ASSET_AI_GENERATE_PAGE.promptEditPopup

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border flex items-center justify-center px-[16px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex flex-col items-center'
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          height: `${popup.height}px`,
          borderRadius: `${popup.radius}px`,
          backgroundColor: popup.background,
          paddingTop: `${popup.paddingTop}px`,
        }}
        catchMove
      >
        <Text className='text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
          {title}
        </Text>

        <View
          className='box-border flex flex-col'
          style={{
            marginTop: `${popup.titleToContentGap}px`,
            width: `${popup.contentWidth}px`,
            height: `${popup.contentHeight}px`,
            borderRadius: `${popup.contentRadius}px`,
            backgroundColor: popup.contentBackground,
            padding: `${popup.contentPaddingY}px ${popup.contentPaddingX}px`,
          }}
        >
          <View
            className='box-border flex shrink-0 items-center justify-center'
            style={{
              width: `${popup.addButtonSize}px`,
              height: `${popup.addButtonSize}px`,
              borderRadius: `${popup.addButtonRadius}px`,
              backgroundColor: popup.addButtonBackground,
              padding: `${popup.addButtonPadding}px`,
            }}
          >
            <Image
              className='block'
              style={{ width: `${popup.addIconSize}px`, height: `${popup.addIconSize}px` }}
              src={popup.addIcon}
              mode='aspectFit'
            />
          </View>

          <Textarea
            className='box-border w-full flex-1 text-[13px] font-normal leading-normal text-[#f7f7f7]'
            style={{ marginTop: '8px', width: '100%', minHeight: '80px' }}
            placeholder={placeholder}
            placeholderClass='text-[13px] font-normal leading-normal text-[#a5a5a5]'
            value={value}
            maxlength={500}
            focus
            onInput={(event) => onChange(event.detail.value)}
          />

          <View
            className='box-border flex w-full shrink-0 flex-row items-center justify-end'
            style={{ marginTop: '8px', gap: `${popup.bottomRowGap}px` }}
          >
            <View
              className='box-border flex shrink-0 flex-row items-center'
              style={{ gap: '4px' }}
              onClick={onGenerate}
            >
              <Text className='text-[13px] font-medium leading-normal text-[#ffffff]'>
                {consumeLabel}
              </Text>
              <Image
                className='block shrink-0'
                style={{ width: `${popup.starSize}px`, height: `${popup.starSize}px` }}
                src={popup.starIcon}
                mode='aspectFit'
              />
              <Text className='text-[13px] font-medium leading-normal text-[#ffffff]'>
                {generatePoints}
              </Text>
            </View>
            <View
              className='box-border flex items-center justify-center'
              style={{
                padding: `${popup.generateButtonPaddingY}px ${popup.generateButtonPaddingX}px`,
                borderRadius: `${popup.generateButtonRadius}px`,
                backgroundColor: popup.generateButtonBackground,
              }}
              onClick={onGenerate}
            >
              <Text className='text-[13px] font-medium leading-normal text-[#ffffff]'>
                {generateLabel}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}
