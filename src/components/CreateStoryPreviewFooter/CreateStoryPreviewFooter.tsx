import { Image, Text, View } from '@tarojs/components'

import { CREATE_STORY_PREVIEW_STEP } from '@/constants/createStoryPreview'

type CreateStoryPreviewFooterProps = {
  isSynthesizing: boolean
  downloadEnabled: boolean
  downloadProcessing: boolean
  onPrev: () => void
  onDownload: () => void
}

export function CreateStoryPreviewFooter({
  isSynthesizing,
  downloadEnabled,
  downloadProcessing,
  onPrev,
  onDownload,
}: CreateStoryPreviewFooterProps) {
  const {
    footerAreaHeight,
    footerAreaBackground,
    footerBottom,
    footerButtonGap,
    prevButtonSize,
    prevButtonIcon,
    downloadButtonWidth,
    downloadButtonHeight,
    downloadButtonRadius,
    downloadButtonBackground,
    downloadButtonDisabledOpacity,
    downloadProcessingLabel,
  } = CREATE_STORY_PREVIEW_STEP

  const isDownloadDisabled = isSynthesizing || !downloadEnabled || downloadProcessing
  const downloadLabel = downloadProcessing ? downloadProcessingLabel : '下载到相册'

  const handleDownload = () => {
    if (isDownloadDisabled) {
      return
    }
    onDownload()
  }

  return (
    <View
      className='fixed bottom-0 left-0 z-10 box-border w-full'
      style={{ height: `${footerAreaHeight}px`, backgroundColor: footerAreaBackground }}
    >
      <View
        className='absolute left-0 box-border flex w-full flex-row items-center justify-center px-[16px]'
        style={{ bottom: `${footerBottom}px`, gap: `${footerButtonGap}px` }}
      >
        <View
          className='box-border flex shrink-0 items-center justify-center'
          style={{
            width: `${prevButtonSize}px`,
            height: `${prevButtonSize}px`,
          }}
          onClick={onPrev}
        >
          <Image
            className='block'
            style={{ width: `${prevButtonSize}px`, height: `${prevButtonSize}px` }}
            src={prevButtonIcon}
            mode='aspectFit'
          />
        </View>

        <View
          className='box-border flex shrink-0 items-center justify-center'
          style={{
            width: `${downloadButtonWidth}px`,
            height: `${downloadButtonHeight}px`,
            borderRadius: `${downloadButtonRadius}px`,
            backgroundColor: downloadButtonBackground,
            opacity: isDownloadDisabled ? downloadButtonDisabledOpacity : 1,
          }}
          onClick={handleDownload}
        >
          <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>{downloadLabel}</Text>
        </View>
      </View>
    </View>
  )
}
