import { Image, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { ASSET_PARSE_EDIT_PAGE } from '@/constants/assetParseEdit'

type AssetParseImagePreviewOverlayProps = {
  visible: boolean
  imageUrl: string
  onClose: () => void
}

export function AssetParseImagePreviewOverlay({
  visible,
  imageUrl,
  onClose,
}: AssetParseImagePreviewOverlayProps) {
  const { imagePreviewDownloadBottom, imagePreviewDownloadSize, imagePreviewDownloadIcon } =
    ASSET_PARSE_EDIT_PAGE

  if (!visible) {
    return null
  }

  const handleDownload = async () => {
    try {
      let filePath = imageUrl

      if (/^https?:\/\//.test(imageUrl)) {
        const result = await Taro.downloadFile({ url: imageUrl })
        filePath = result.tempFilePath
      }

      await Taro.saveImageToPhotosAlbum({ filePath })
      void Taro.showToast({ title: '已保存到相册', icon: 'success' })
    } catch {
      void Taro.showToast({ title: '保存失败', icon: 'none' })
    }
  }

  return (
    <View
      className='fixed inset-0 z-[10001] box-border bg-black'
      catchMove
      onClick={onClose}
    >
      <View className='box-border flex h-full w-full items-center justify-center px-[16px]'>
        <Image className='block max-h-full max-w-full' src={imageUrl} mode='aspectFit' />
      </View>

      <View
        className='absolute left-0 box-border flex w-full justify-center'
        style={{ bottom: `${imagePreviewDownloadBottom}px` }}
        catchClick={handleDownload}
      >
        <View
          className='box-border flex items-center justify-center'
          style={{
            width: `${imagePreviewDownloadSize}px`,
            height: `${imagePreviewDownloadSize}px`,
          }}
        >
          <Image
            className='block'
            style={{
              width: `${imagePreviewDownloadSize}px`,
              height: `${imagePreviewDownloadSize}px`,
            }}
            src={imagePreviewDownloadIcon}
            mode='aspectFit'
          />
        </View>
      </View>
    </View>
  )
}
