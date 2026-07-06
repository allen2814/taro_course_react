import { Image, Text, View } from '@tarojs/components'

import {
  ASSET_DETAIL_PAGE,
  type AssetDetailMoreActionKey,
} from '@/constants/assetDetail'

type AssetDetailMoreActionSheetProps = {
  visible: boolean
  onClose: () => void
  onSelect: (action: AssetDetailMoreActionKey) => void
}

export function AssetDetailMoreActionSheet({
  visible,
  onClose,
  onSelect,
}: AssetDetailMoreActionSheetProps) {
  const sheet = ASSET_DETAIL_PAGE.moreActionSheet

  if (!visible) {
    return null
  }

  const handleSelect = (action: AssetDetailMoreActionKey) => {
    onSelect(action)
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[10005] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        catchMove
        onClick={(event) => event.stopPropagation()}
      >
        <View
          className='box-border flex w-full flex-col items-center'
          style={{
            maxWidth: `${sheet.width}px`,
            paddingTop: `${sheet.paddingTop}px`,
            paddingBottom: `${sheet.paddingBottom}px`,
            paddingLeft: `${sheet.paddingX}px`,
            paddingRight: `${sheet.paddingX}px`,
            borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
            borderTopRightRadius: `${sheet.borderRadiusTop}px`,
            backgroundColor: sheet.background,
          }}
        >
          <View
            className='box-border flex w-full flex-col self-stretch'
            style={{ gap: `${sheet.actionGap}px` }}
          >
            {sheet.options.map((option) => (
              <View
                key={option.key}
                className='box-border flex w-full flex-row items-center self-stretch'
                style={{
                  padding: `${sheet.actionPaddingY}px ${sheet.actionPaddingX}px`,
                  gap: `${sheet.actionInnerGap}px`,
                  borderRadius: `${sheet.actionRadius}px`,
                  backgroundColor: sheet.actionBackground,
                }}
                onClick={() => handleSelect(option.key)}
              >
                <Image
                  className='block shrink-0'
                  style={{
                    width: `${sheet.actionIconSize}px`,
                    height: `${sheet.actionIconSize}px`,
                  }}
                  src={option.icon}
                  mode='aspectFit'
                />
                <Text className='text-[13px] font-medium leading-normal text-[#f7f7f7]'>
                  {option.label}
                </Text>
              </View>
            ))}
          </View>

          <View
            className='box-border flex items-center justify-center'
            style={{
              marginTop: `${sheet.actionToCancelGap}px`,
              width: `${sheet.cancelWidth}px`,
              maxWidth: '100%',
              padding: `${sheet.cancelPaddingY}px ${sheet.cancelPaddingX}px`,
              borderRadius: `${sheet.cancelRadius}px`,
              backgroundColor: sheet.cancelBackground,
            }}
            onClick={onClose}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
              {sheet.cancelLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}
