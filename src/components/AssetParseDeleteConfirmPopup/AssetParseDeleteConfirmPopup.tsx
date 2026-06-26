import { Text, View } from '@tarojs/components'

import { getAssetParseDeleteLabels, type AssetParseItemType } from '@/constants/assetParseCopy'
import { ASSET_PARSE_DELETE_CONFIRM } from '@/constants/assetParseManage'

type AssetParseDeleteConfirmPopupProps = {
  visible: boolean
  type: AssetParseItemType
  name: string
  onClose: () => void
  onConfirm: () => void
}

export function AssetParseDeleteConfirmPopup({
  visible,
  type,
  name,
  onClose,
  onConfirm,
}: AssetParseDeleteConfirmPopupProps) {
  const popup = ASSET_PARSE_DELETE_CONFIRM
  const labels = getAssetParseDeleteLabels(type)

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border flex items-center justify-center px-[48px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex flex-col items-center'
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          borderRadius: `${popup.radius}px`,
          backgroundColor: popup.background,
          paddingTop: `${popup.paddingTop}px`,
          paddingBottom: `${popup.paddingBottom}px`,
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
        }}
      >
        <Text className='self-stretch text-center text-[17px] font-medium leading-normal text-[#f7f7f7]'>
          {labels.title}
        </Text>
        <Text
          className='self-stretch text-center text-[14px] font-normal leading-[21px]'
          style={{ marginTop: `${popup.titleToMessageGap}px` }}
        >
          <Text className='text-[#d0d0d0]'>{labels.prefix}</Text>
          <Text style={{ color: popup.messageNameColor }}>[{name}]</Text>
          <Text className='text-[#d0d0d0]'>{labels.suffix}</Text>
        </Text>
        <View
          className='box-border mt-[20px] flex w-full shrink-0 flex-row items-center justify-between'
          style={{ gap: `${popup.buttonGap}px` }}
        >
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              paddingTop: `${popup.buttonPaddingY}px`,
              paddingBottom: `${popup.buttonPaddingY}px`,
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
            className='box-border flex shrink-0 items-center justify-center'
            style={{
              width: `${popup.confirmWidth}px`,
              paddingTop: `${popup.buttonPaddingY}px`,
              paddingBottom: `${popup.buttonPaddingY}px`,
              paddingLeft: '12px',
              paddingRight: '12px',
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.confirmBackground,
            }}
            onClick={onConfirm}
          >
            <Text className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'>
              确认删除
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}
