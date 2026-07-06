import { Image, Text, Video, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'

import { MediaProgressBar } from '@/components/MediaProgressBar/MediaProgressBar'
import { PageNavHeader } from '@/components/PageNavHeader/PageNavHeader'
import { ASSET_DETAIL_PAGE } from '@/constants/assetDetail'
import { getArtStyleById } from '@/constants/createStory'
import { PAGE_HEADER } from '@/constants/pageHeader'
import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'
import type { StoryAssetDraft } from '@/types/storyAsset'
import { getStoryAspectLabel } from '@/utils/storyAssetStore'

type AssetDetailCompletedVideoProps = {
  draft: StoryAssetDraft
  cleanScreen?: boolean
  onEdit: () => void
  onMore: () => void
  onExitCleanScreen?: () => void
}

function TagPill({ label }: { label: string }) {
  const { tagsPaddingY, tagsPaddingX, tagsRadius, tagsBackground } =
    ASSET_DETAIL_PAGE.completedVideo

  return (
    <View
      className='box-border inline-flex items-center justify-center'
      style={{
        padding: `${tagsPaddingY}px ${tagsPaddingX}px`,
        borderRadius: `${tagsRadius}px`,
        backgroundColor: tagsBackground,
      }}
    >
      <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>{label}</Text>
    </View>
  )
}

export function AssetDetailCompletedVideo({
  draft,
  cleanScreen = false,
  onEdit,
  onMore,
  onExitCleanScreen,
}: AssetDetailCompletedVideoProps) {
  const completed = ASSET_DETAIL_PAGE.completedVideo
  const cleanScreenConfig = completed.cleanScreen
  const { storyboardVideo } = STORYBOARD_EDITOR_PAGE
  const videoContextRef = useRef<Taro.VideoContext | null>(null)
  const centerPlayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [showCenterPlay, setShowCenterPlay] = useState(false)

  const filmTitle = draft.filmName.trim() || '未命名短片'
  const styleLabel = getArtStyleById(draft.artStyleId).label
  const aspectLabel = getStoryAspectLabel(draft.aspectRatio)
  const effectiveDuration =
    duration > 0 ? duration : storyboardVideo.mockVideoDuration
  const shouldMountVideo = playing || cleanScreen

  const ensureVideoContext = () => {
    if (!videoContextRef.current) {
      videoContextRef.current = Taro.createVideoContext(completed.videoId)
    }
    return videoContextRef.current
  }

  const handlePlay = () => {
    setPlaying(true)
    ensureVideoContext().play()
  }

  const handlePause = () => {
    setPlaying(false)
    ensureVideoContext().pause()
  }

  const handleTogglePlayback = () => {
    if (playing) {
      handlePause()
      return
    }

    handlePlay()
  }

  const handleCloseCleanScreen = () => {
    if (videoContextRef.current) {
      videoContextRef.current.stop()
    }
    setPlaying(false)
    setShowCenterPlay(false)
    onExitCleanScreen?.()
  }

  useEffect(() => {
    if (!cleanScreen) {
      setShowCenterPlay(false)
      if (centerPlayTimerRef.current) {
        clearTimeout(centerPlayTimerRef.current)
        centerPlayTimerRef.current = null
      }
      return
    }

    setShowCenterPlay(true)
    setPlaying(true)
    ensureVideoContext().play()

    centerPlayTimerRef.current = setTimeout(() => {
      setShowCenterPlay(false)
      centerPlayTimerRef.current = null
    }, cleanScreenConfig.centerPlayVisibleMs)

    return () => {
      if (centerPlayTimerRef.current) {
        clearTimeout(centerPlayTimerRef.current)
        centerPlayTimerRef.current = null
      }
    }
  }, [cleanScreen, cleanScreenConfig.centerPlayVisibleMs])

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

  return (
    <View className='box-border flex h-screen w-full flex-col overflow-hidden bg-[#000000]'>
      {!cleanScreen ? (
        <View className='shrink-0' style={{ paddingTop: `${PAGE_HEADER.regionTop}px` }}>
          <PageNavHeader title='短片详情' showBack />
        </View>
      ) : null}

      <View className='box-border flex min-h-0 flex-1 flex-col'>
        <View className='relative min-h-0 flex-1 overflow-hidden'>
          {!shouldMountVideo ? (
            <Image
              className='absolute inset-0 h-full w-full'
              src={storyboardVideo.mockVideoCover}
              mode='aspectFill'
            />
          ) : null}

          {shouldMountVideo ? (
            <Video
              id={completed.videoId}
              className='absolute inset-0 h-full w-full'
              src={storyboardVideo.mockVideoUrl}
              poster={storyboardVideo.mockVideoCover}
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

          {!cleanScreen && !playing ? (
            <View
              className='absolute left-1/2 top-1/2 box-border -translate-x-1/2 -translate-y-1/2'
              onClick={handlePlay}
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

          {cleanScreen && showCenterPlay ? (
            <View className='pointer-events-none absolute left-1/2 top-1/2 box-border -translate-x-1/2 -translate-y-1/2'>
              <Image
                className='block'
                style={{
                  width: `${cleanScreenConfig.centerPlaySize}px`,
                  height: `${cleanScreenConfig.centerPlaySize}px`,
                }}
                src={cleanScreenConfig.centerPlayIcon}
                mode='aspectFit'
              />
            </View>
          ) : null}

          {!cleanScreen ? (
            <View
              className='pointer-events-none absolute left-0 box-border w-full'
              style={{
                bottom: `${completed.titleBottom}px`,
                paddingLeft: `${completed.overlayLeft}px`,
                paddingRight: `${completed.overlayLeft}px`,
              }}
            >
              <Text className='text-[17px] font-medium leading-normal text-[#f7f7f7]'>
                {filmTitle}
              </Text>

              <View
                className='box-border flex flex-row items-center'
                style={{
                  marginTop: `${completed.titleToTagsGap}px`,
                  gap: `${completed.tagsGap}px`,
                }}
              >
                <TagPill label={styleLabel} />
                <TagPill label={aspectLabel} />
              </View>

              <View
                className='box-border w-full'
                style={{ marginTop: `${completed.tagsToProgressGap}px` }}
              >
                <MediaProgressBar
                  currentTime={currentTime}
                  duration={effectiveDuration}
                  trackWidth={completed.progressTrackWidth}
                  timeLayout='below-split'
                />
              </View>
            </View>
          ) : null}
        </View>

        {cleanScreen ? (
          <View
            className='box-border flex shrink-0 flex-row items-center justify-between'
            style={{
              marginTop: `${cleanScreenConfig.videoToControlsGap}px`,
              paddingLeft: `${cleanScreenConfig.controlLeft}px`,
              paddingRight: `${cleanScreenConfig.controlRight}px`,
              paddingBottom: `${cleanScreenConfig.controlsBottom}px`,
            }}
          >
            <Image
              className='block'
              style={{
                width: `${cleanScreenConfig.controlIconSize}px`,
                height: `${cleanScreenConfig.controlIconSize}px`,
              }}
              src={cleanScreenConfig.closeIcon}
              mode='aspectFit'
              onClick={handleCloseCleanScreen}
            />
            <Image
              className='block'
              style={{
                width: `${cleanScreenConfig.controlIconSize}px`,
                height: `${cleanScreenConfig.controlIconSize}px`,
              }}
              src={
                playing
                  ? cleanScreenConfig.pauseIcon
                  : cleanScreenConfig.centerPlayIcon
              }
              mode='aspectFit'
              onClick={handleTogglePlayback}
            />
          </View>
        ) : (
          <View
            className='box-border flex shrink-0 flex-row items-center justify-end'
            style={{
              marginTop: `${completed.videoToActionsGap}px`,
              paddingRight: `${completed.actionRight}px`,
              paddingBottom: `${completed.actionsBottom}px`,
              gap: `${completed.actionGap}px`,
            }}
          >
            <Image
              className='block'
              style={{
                width: `${completed.editIconSize}px`,
                height: `${completed.editIconSize}px`,
              }}
              src={ASSET_DETAIL_PAGE.icons.completedEdit}
              mode='aspectFit'
              onClick={onEdit}
            />
            <Image
              className='block'
              style={{
                width: `${completed.moreIconSize}px`,
                height: `${completed.moreIconSize}px`,
              }}
              src={ASSET_DETAIL_PAGE.icons.completedMore}
              mode='aspectFit'
              onClick={onMore}
            />
          </View>
        )}
      </View>
    </View>
  )
}
