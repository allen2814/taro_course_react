import { Image, Text, Video, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useMemo, useRef, useState } from 'react'

import { HistoryRecordDownloadConfirmPopup } from '@/components/HistoryRecordDownloadConfirmPopup/HistoryRecordDownloadConfirmPopup'
import { MediaProgressBar } from '@/components/MediaProgressBar/MediaProgressBar'
import { formatMediaTime, parseMediaDurationLabel } from '@/constants/mediaProgressBar'
import {
  STORYBOARD_EDITOR_PAGE,
  type StoryboardHistoryRecordItem,
} from '@/constants/storyboardEditor'
import {
  isWifiNetwork,
  saveHistoryRecordToAlbum,
} from '@/utils/historyRecordMedia'

type HistoryRecordPreviewVariant = 'history' | 'editorFullscreen'

type HistoryRecordPreviewSheetProps = {
  visible: boolean
  item: StoryboardHistoryRecordItem | null
  variant?: HistoryRecordPreviewVariant
  onClose: () => void
  onApplyVideo?: (item: StoryboardHistoryRecordItem) => void
}

export function HistoryRecordPreviewSheet({
  visible,
  item,
  variant = 'history',
  onClose,
  onApplyVideo,
}: HistoryRecordPreviewSheetProps) {
  const preview = STORYBOARD_EDITOR_PAGE.historyRecordSheet.previewSheet
  const editorFullscreen = STORYBOARD_EDITOR_PAGE.storyboardVideo.fullscreenPreview
  const isEditorFullscreen = variant === 'editorFullscreen'
  const videoContextRef = useRef<Taro.VideoContext | null>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [downloadConfirmVisible, setDownloadConfirmVisible] = useState(false)

  const isVideo = item?.type === 'video'
  const videoId = 'history-record-preview-video'
  const posterUrl = item?.cover ?? ''
  const mediaUrl = item?.mediaUrl ?? item?.cover ?? ''
  const fallbackDuration = useMemo(
    () => parseMediaDurationLabel(item?.duration),
    [item?.duration],
  )

  useEffect(() => {
    if (!visible) {
      setPlaying(false)
      setCurrentTime(0)
      setDuration(0)
      setDownloadConfirmVisible(false)
      videoContextRef.current = null
    }
  }, [visible, item?.id])

  if (!visible || !item) {
    return null
  }

  const effectiveDuration = duration > 0 ? duration : fallbackDuration
  const showInlineProgress = isVideo && playing && !isEditorFullscreen

  const handleClose = () => {
    if (videoContextRef.current) {
      videoContextRef.current.stop()
    }
    onClose()
  }

  const handlePlay = () => {
    if (!videoContextRef.current) {
      videoContextRef.current = Taro.createVideoContext(videoId)
    }
    setPlaying(true)
    videoContextRef.current.play()
  }

  const handleTimeUpdate = (event: { detail: { currentTime: number; duration?: number } }) => {
    setCurrentTime(event.detail.currentTime)
    if (event.detail.duration && event.detail.duration > 0) {
      setDuration(event.detail.duration)
    }
  }

  const handleLoadedMetaData = (event: { detail: { duration: number } }) => {
    if (event.detail.duration > 0) {
      setDuration(event.detail.duration)
    }
  }

  const handleVideoEnded = () => {
    setPlaying(false)
    setCurrentTime(effectiveDuration)
  }

  const proceedDownload = async () => {
    try {
      const saved = await saveHistoryRecordToAlbum(item)
      if (saved) {
        void Taro.showToast({ title: '已保存到相册', icon: 'success' })
      }
    } catch {
      void Taro.showToast({ title: '保存失败', icon: 'none' })
    }
  }

  const handleDownload = async () => {
    const onWifi = await isWifiNetwork()
    if (!onWifi) {
      setDownloadConfirmVisible(true)
      return
    }

    await proceedDownload()
  }

  const handleDownloadConfirm = () => {
    setDownloadConfirmVisible(false)
    void proceedDownload()
  }

  const handleApplyVideo = () => {
    onApplyVideo?.(item)
    void Taro.showToast({ title: preview.applyButtonLabel, icon: 'none' })
    handleClose()
  }

  return (
    <View className='fixed inset-0 z-[10006] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={handleClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col'
        catchMove
        onClick={(event) => event.stopPropagation()}
      >
        <View
          className='relative box-border w-full overflow-hidden'
          style={{
            height: `${preview.height}px`,
            borderTopLeftRadius: `${preview.borderRadiusTop}px`,
            borderTopRightRadius: `${preview.borderRadiusTop}px`,
            backgroundColor: preview.background,
          }}
        >
          <View
            className='relative box-border w-full overflow-hidden'
            style={{ height: `${preview.mediaHeight}px` }}
          >
            {!isVideo || !playing ? (
              <Image className='block h-full w-full' src={posterUrl} mode='aspectFill' />
            ) : null}

            {isVideo && playing ? (
              <Video
                id={videoId}
                className='absolute inset-0 h-full w-full'
                src={mediaUrl}
                poster={posterUrl}
                controls={false}
                showCenterPlayBtn={false}
                showPlayBtn={false}
                showFullscreenBtn={false}
                showProgress={false}
                objectFit='cover'
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetaData={handleLoadedMetaData}
                onEnded={handleVideoEnded}
              />
            ) : null}

            <View
              className='pointer-events-none absolute inset-0'
              style={{ backgroundColor: preview.mediaOverlay }}
            />

            {isVideo && !playing ? (
              <View
                className='absolute left-1/2 top-1/2 box-border -translate-x-1/2 -translate-y-1/2'
                onClick={handlePlay}
              >
                <Image
                  className='block'
                  style={{
                    width: `${preview.playButtonSize}px`,
                    height: `${preview.playButtonSize}px`,
                  }}
                  src={preview.icons.play}
                  mode='aspectFit'
                />
              </View>
            ) : null}

            {showInlineProgress ? (
              <View
                className='absolute left-1/2 box-border -translate-x-1/2'
                style={{ bottom: `${preview.progressBottom}px` }}
              >
                <MediaProgressBar currentTime={currentTime} duration={effectiveDuration} />
              </View>
            ) : null}
          </View>

          <View
            className='relative box-border w-full'
            style={{ height: `${preview.footerHeight}px` }}
          >
            {isVideo && isEditorFullscreen ? (
              <>
                <View
                  className='box-border w-full'
                  style={{
                    marginTop: `${editorFullscreen.videoToProgressGap}px`,
                    paddingLeft: `${editorFullscreen.footerPaddingX}px`,
                    paddingRight: `${editorFullscreen.footerPaddingX}px`,
                  }}
                >
                  <MediaProgressBar
                    currentTime={currentTime}
                    duration={effectiveDuration}
                    trackWidth={editorFullscreen.progressTrackWidth}
                    showTimes={false}
                  />
                </View>
                <View
                  className='box-border flex w-full flex-row items-center justify-between'
                  style={{
                    marginTop: `${editorFullscreen.progressToTimeGap}px`,
                    paddingLeft: `${editorFullscreen.footerPaddingX}px`,
                    paddingRight: `${editorFullscreen.footerPaddingX}px`,
                  }}
                >
                  <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>
                    {`${formatMediaTime(currentTime)} / ${formatMediaTime(effectiveDuration)}`}
                  </Text>
                  <View
                    className='box-border flex shrink-0 items-center justify-center'
                    style={{
                      width: `${editorFullscreen.downloadSize}px`,
                      height: `${editorFullscreen.downloadSize}px`,
                    }}
                    onClick={handleDownload}
                  >
                    <Image
                      className='block'
                      style={{
                        width: `${editorFullscreen.downloadSize}px`,
                        height: `${editorFullscreen.downloadSize}px`,
                      }}
                      src={preview.icons.download}
                      mode='aspectFit'
                    />
                  </View>
                </View>
              </>
            ) : isVideo ? (
              <View
                className='box-border flex w-full flex-row items-center justify-between'
                style={{
                  paddingTop: `${preview.footerPaddingTop}px`,
                  paddingLeft: `${preview.footerPaddingX}px`,
                  paddingRight: `${preview.footerPaddingX}px`,
                }}
              >
                <View
                  className='box-border flex shrink-0 items-center justify-center'
                  style={{
                    width: `${preview.downloadSize}px`,
                    height: `${preview.downloadSize}px`,
                  }}
                  onClick={handleDownload}
                >
                  <Image
                    className='block'
                    style={{
                      width: `${preview.downloadSize}px`,
                      height: `${preview.downloadSize}px`,
                    }}
                    src={preview.icons.download}
                    mode='aspectFit'
                  />
                </View>
                <View
                  className='box-border flex shrink-0 items-center justify-center'
                  style={{
                    width: `${preview.applyButtonWidth}px`,
                    height: `${preview.applyButtonHeight}px`,
                    borderRadius: `${preview.applyButtonRadius}px`,
                    backgroundColor: preview.applyButtonBackground,
                  }}
                  onClick={handleApplyVideo}
                >
                  <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>
                    {preview.applyButtonLabel}
                  </Text>
                </View>
              </View>
            ) : (
              <View
                className='absolute left-0 box-border flex w-full justify-center'
                style={{ top: `${preview.footerPaddingTop}px` }}
                onClick={handleDownload}
              >
                <View
                  className='box-border flex items-center justify-center'
                  style={{
                    width: `${preview.downloadSize}px`,
                    height: `${preview.downloadSize}px`,
                  }}
                >
                  <Image
                    className='block'
                    style={{
                      width: `${preview.downloadSize}px`,
                      height: `${preview.downloadSize}px`,
                    }}
                    src={preview.icons.download}
                    mode='aspectFit'
                  />
                </View>
              </View>
            )}
          </View>
        </View>
      </View>

      <HistoryRecordDownloadConfirmPopup
        visible={downloadConfirmVisible}
        zIndex={10007}
        onClose={() => setDownloadConfirmVisible(false)}
        onConfirm={handleDownloadConfirm}
      />
    </View>
  )
}
