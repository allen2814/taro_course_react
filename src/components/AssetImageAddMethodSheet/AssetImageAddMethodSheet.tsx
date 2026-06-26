import { Image, Text, View } from '@tarojs/components'

import {
  ASSET_IMAGE_ADD_METHOD_SHEET,
  type AssetImageAddMethod,
} from '@/constants/assetParseEdit'

type AssetImageAddMethodSheetProps = {
  visible: boolean
  onClose: () => void
  onSelect: (method: AssetImageAddMethod) => void
}

function MethodActionRow({
  icon,
  label,
  onClick,
}: {
  icon: string
  label: string
  onClick: () => void
}) {
  const {
    actionPaddingY,
    actionPaddingX,
    actionRadius,
    actionBackground,
    actionIconSize,
    actionIconGap,
  } = ASSET_IMAGE_ADD_METHOD_SHEET

  return (
    <View
      className='box-border flex w-full flex-row items-center self-stretch'
      style={{
        padding: `${actionPaddingY}px ${actionPaddingX}px`,
        gap: `${actionIconGap}px`,
        borderRadius: `${actionRadius}px`,
        backgroundColor: actionBackground,
      }}
      onClick={onClick}
    >
      <Image
        className='block shrink-0'
        style={{ width: `${actionIconSize}px`, height: `${actionIconSize}px` }}
        src={icon}
        mode='aspectFit'
      />
      <Text className='text-[13px] font-medium leading-normal text-[#f7f7f7]'>{label}</Text>
    </View>
  )
}

export function AssetImageAddMethodSheet({
  visible,
  onClose,
  onSelect,
}: AssetImageAddMethodSheetProps) {
  const sheet = ASSET_IMAGE_ADD_METHOD_SHEET

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[9999] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        style={{
          width: `${sheet.width}px`,
          maxWidth: '100%',
          height: `${sheet.height}px`,
          paddingTop: `${sheet.paddingTop}px`,
          paddingLeft: `${sheet.paddingX}px`,
          paddingRight: `${sheet.paddingX}px`,
          paddingBottom: `${sheet.paddingBottom}px`,
          borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
          borderTopRightRadius: `${sheet.borderRadiusTop}px`,
          backgroundColor: sheet.background,
        }}
        catchMove
      >
        <Text className='self-stretch text-center text-[17px] font-medium leading-normal text-[#f7f7f7]'>
          选择添加方式
        </Text>

        <View
          className='box-border flex w-full flex-col self-stretch'
          style={{ marginTop: `${sheet.titleToActionsGap}px` }}
        >
          {sheet.options.map((option, index) => (
            <View
              key={option.key}
              style={index > 0 ? { marginTop: `${sheet.actionGap}px` } : undefined}
            >
              <MethodActionRow
                icon={option.icon}
                label={option.label}
                onClick={() => onSelect(option.key)}
              />
            </View>
          ))}
        </View>

        <View
          className='box-border flex flex-row items-center justify-center'
          style={{
            marginTop: `${sheet.actionToCancelGap}px`,
            width: `${sheet.cancelWidth}px`,
            padding: `${sheet.cancelPaddingY}px ${sheet.cancelPaddingX}px`,
            borderRadius: `${sheet.cancelRadius}px`,
            backgroundColor: sheet.cancelBackground,
          }}
          onClick={onClose}
        >
          <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>取消</Text>
        </View>
      </View>
    </View>
  )
}
