import { Image, Text, Video, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'

import { MediaProgressBar } from '@/components/MediaProgressBar/MediaProgressBar'
import {
  STORYBOARD_EDITOR_PAGE,
  type StoryboardEditorPreviewStatus,
  type StoryboardEditorTabKey,
} from '@/constants/storyboardEditor'

type StoryboardEditorPreviewProps = {
  mode: StoryboardEditorTabKey
  status: StoryboardEditorPreviewStatus
  generateProgress: number
  resultImageUrl?: string
  onFullscreenClick?: () => void
}

export function StoryboardEditorPreview({
  mode,
  status,
  generateProgress,
  resultImageUrl,
  onFullscreenClick,
}: StoryboardEditorPreviewProps) {
  const {
    contentWidth,
    panelHeight,
    panelRadius,
    panelBackground,
    previewEmptyIconWidth,
    previewEmptyIconHeight,
    previewEmptyIconToTitleGap,
    previewEmptyTitleToTipGap,
    referenceImagePreview,
    storyboardVideo,
    icons,
  } = STORYBOARD_EDITOR_PAGE

  const isVideoMode = mode === 'storyboardVideo'
  const videoId = 'storyboard-editor-preview-video'
  const videoContextRef = useRef<Taro.VideoContext | null>(null)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [videoCurrentTime, setVideoCurrentTime] = useState(0)

  const previewBackground =
    isVideoMode && status === 'generating'
      ? storyboardVideo.generatingPreviewBackground
      : panelBackground

  useEffect(() => {
    if (status !== 'done') {
      setVideoPlaying(false)
      setVideoCurrentTime(0)
      videoContextRef.current = null
    }
  }, [status, mode])

  const handleVideoPlay = () => {
    if (!videoContextRef.current) {
      videoContextRef.current = Taro.createVideoContext(videoId)
    }
    setVideoPlaying(true)
    videoContextRef.current.play()
  }

  const handleFullscreen = () => {
    onFullscreenClick?.()
  }

  const renderEmpty = () => (
    <>
      <Image
        className='block'
        style={{
          width: `${previewEmptyIconWidth}px`,
          height: `${previewEmptyIconHeight}px`,
        }}
        src={icons.previewEmpty}
        mode='aspectFit'
      />
      <Text
        className='text-center text-[13px] font-medium leading-normal text-[#f7f7f7]'
        style={{ marginTop: `${previewEmptyIconToTitleGap}px` }}
      >
        {isVideoMode ? '暂无预览视频' : '暂无预览画面'}
      </Text>
      <Text
        className='text-center text-[11px] font-normal leading-normal text-[#8d8c91]'
        style={{ marginTop: `${previewEmptyTitleToTipGap}px` }}
      >
        点击下方&quot;生成&quot;开始创作
      </Text>
    </>
  )

  const renderGenerating = () => {
    if (isVideoMode) {
      return (
        <Text className='self-stretch text-center text-[13px] font-normal leading-[20.8px] text-[#ffffff]'>
          生成中...{generateProgress}%
        </Text>
      )
    }

    return (
      <View className='box-border flex flex-col items-center'>
        <Image
          className='block'
          style={{
            width: `${referenceImagePreview.generatingIconWidth}px`,
            height: `${referenceImagePreview.generatingIconHeight}px`,
          }}
          src={referenceImagePreview.generatingIcon}
          mode='aspectFit'
        />
        <Text
          className='self-stretch text-center text-[13px] font-normal leading-[20.8px] text-[#ffffff]'
          style={{ marginTop: `${referenceImagePreview.generatingTextGap}px` }}
        >
          生成中...{generateProgress}%
        </Text>
      </View>
    )
  }

  const renderImageDone = () => (
    <View
      className='box-border flex h-full w-full items-start'
      style={{
        paddingLeft: `${referenceImagePreview.resultPaddingLeft}px`,
        paddingTop: `${referenceImagePreview.resultPaddingTop}px`,
      }}
    >
      <Image
        className='block'
        style={{
          width: `${referenceImagePreview.resultImageWidth}px`,
          height: `${referenceImagePreview.resultImageHeight}px`,
          borderRadius: `${referenceImagePreview.resultImageRadius}px`,
          backgroundColor: referenceImagePreview.resultImageBackground,
        }}
        src={resultImageUrl ?? referenceImagePreview.mockResultImage}
        mode='aspectFill'
      />
    </View>
  )

  const renderVideoDone = () => (
    <>
      {!videoPlaying ? (
        <Image
          className='absolute inset-0 h-full w-full'
          src={storyboardVideo.mockVideoCover}
          mode='aspectFill'
        />
      ) : (
        <Video
          id={videoId}
          className='absolute inset-0 h-full w-full'
          src={storyboardVideo.mockVideoUrl}
          poster={storyboardVideo.mockVideoCover}
          controls={false}
          showCenterPlayBtn={false}
          showPlayBtn={false}
          showFullscreenBtn={false}
          showProgress={false}
          objectFit='cover'
          onTimeUpdate={(event) => setVideoCurrentTime(event.detail.currentTime)}
          onEnded={() => setVideoPlaying(false)}
        />
      )}

      {!videoPlaying ? (
        <View
          className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
          onClick={handleVideoPlay}
        >
          <Image
            className='block'
            style={{
              width: `${storyboardVideo.playButtonSize}px`,
              height: `${storyboardVideo.playButtonSize}px`,
            }}
            src={storyboardVideo.playButtonIcon}
            mode='aspectFit'
          />
        </View>
      ) : null}

      <View
        className='absolute left-0 box-border w-full'
        style={{
          bottom: `${storyboardVideo.progressBottom}px`,
          paddingLeft: `${referenceImagePreview.resultPaddingLeft}px`,
          paddingRight: `${referenceImagePreview.resultPaddingLeft}px`,
        }}
      >
        <MediaProgressBar
          currentTime={videoCurrentTime}
          duration={storyboardVideo.mockVideoDuration}
          trackWidth={storyboardVideo.progressTrackWidth}
          timeLayout='above-combined'
          timeGap={storyboardVideo.progressTimeAbove}
          fullscreenIcon={storyboardVideo.fullscreenIcon}
          fullscreenButtonSize={storyboardVideo.fullscreenButtonSize}
          progressToFullscreenGap={storyboardVideo.progressToFullscreenGap}
          onFullscreenClick={handleFullscreen}
        />
      </View>
    </>
  )

  return (
    <View
      className='relative box-border flex w-full flex-col items-center justify-center overflow-hidden'
      style={{
        width: `${contentWidth}px`,
        height: `${panelHeight}px`,
        borderRadius: `${panelRadius}px`,
        backgroundColor: previewBackground,
      }}
    >
      {status === 'empty' ? renderEmpty() : null}
      {status === 'generating' ? renderGenerating() : null}
      {status === 'done' && !isVideoMode ? renderImageDone() : null}
      {status === 'done' && isVideoMode ? renderVideoDone() : null}
    </View>
  )
}
