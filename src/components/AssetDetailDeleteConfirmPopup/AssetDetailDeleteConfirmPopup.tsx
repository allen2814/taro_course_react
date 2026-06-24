import { Text, View } from '@tarojs/components'

import { ASSET_DETAIL_PAGE } from '@/constants/assetDetail'

type AssetDetailDeleteConfirmPopupProps = {
  visible: boolean
  title: string
  onClose: () => void
  onConfirm: () => void
}

export function AssetDetailDeleteConfirmPopup({
  visible,
  title,
  onClose,
  onConfirm,
}: AssetDetailDeleteConfirmPopupProps) {
  const {
    width,
    height,
    radius,
    background,
    paddingTop,
    titleToMessageGap,
    paddingBottom,
    buttonGap,
    buttonRadius,
    cancelBackground,
    confirmBackground,
    confirmWidth,
    buttonPaddingY,
    buttonPaddingX,
  } = ASSET_DETAIL_PAGE.deleteConfirm

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border flex items-center justify-center px-[48px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex flex-col items-center'
        style={{
          width: `${width}px`,
          maxWidth: '100%',
          height: `${height}px`,
          borderRadius: `${radius}px`,
          backgroundColor: background,
          paddingTop: `${paddingTop}px`,
          paddingBottom: `${paddingBottom}px`,
          paddingLeft: '16px',
          paddingRight: '16px',
        }}
      >
        <Text className='self-stretch text-center text-[13px] font-medium leading-[19.5px] text-[#f7f7f7]'>
          确认删除“{title}”吗
        </Text>
        <Text
          className='self-stretch text-center text-[11px] font-normal leading-[16.5px] text-[#d0d0d0]'
          style={{ marginTop: `${titleToMessageGap}px` }}
        >
          删除后，本集所有内容将被永久删除，无法找回。
        </Text>
        <View
          className='box-border mt-auto flex w-full shrink-0 flex-row items-center justify-between'
          style={{ gap: `${buttonGap}px` }}
        >
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              paddingTop: `${buttonPaddingY}px`,
              paddingBottom: `${buttonPaddingY}px`,
              paddingLeft: '16px',
              paddingRight: '16px',
              borderRadius: `${buttonRadius}px`,
              backgroundColor: cancelBackground,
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
              width: `${confirmWidth}px`,
              paddingTop: `${buttonPaddingY}px`,
              paddingBottom: `${buttonPaddingY}px`,
              paddingLeft: '12px',
              paddingRight: '12px',
              borderRadius: `${buttonRadius}px`,
              backgroundColor: confirmBackground,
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
