import { Image, Text, View } from '@tarojs/components'

import {
  formatMediaTime,
  getMediaProgressRatio,
  MEDIA_PROGRESS_BAR,
} from '@/constants/mediaProgressBar'

type MediaProgressBarProps = {
  currentTime: number
  duration: number
  trackWidth?: number
  trackHeight?: number
  trackRadius?: number
  trackBackground?: string
  progressBackground?: string
  thumbSize?: number
  thumbColor?: string
  timeGap?: number
  timeColor?: string
  showTimes?: boolean
  timeLayout?: 'below-split' | 'above-combined'
  fullscreenIcon?: string
  fullscreenButtonSize?: number
  progressToFullscreenGap?: number
  onFullscreenClick?: () => void
}

export function MediaProgressBar({
  currentTime,
  duration,
  trackWidth = MEDIA_PROGRESS_BAR.trackWidth,
  trackHeight = MEDIA_PROGRESS_BAR.trackHeight,
  trackRadius = MEDIA_PROGRESS_BAR.trackRadius,
  trackBackground = MEDIA_PROGRESS_BAR.trackBackground,
  progressBackground = MEDIA_PROGRESS_BAR.progressBackground,
  thumbSize = MEDIA_PROGRESS_BAR.thumbSize,
  thumbColor = MEDIA_PROGRESS_BAR.thumbColor,
  timeGap = MEDIA_PROGRESS_BAR.timeGap,
  timeColor = MEDIA_PROGRESS_BAR.timeColor,
  showTimes = true,
  timeLayout = 'below-split',
  fullscreenIcon,
  fullscreenButtonSize = 20,
  progressToFullscreenGap = 12,
  onFullscreenClick,
}: MediaProgressBarProps) {
  const progressRatio = getMediaProgressRatio(currentTime, duration)
  const filledWidth = trackWidth * progressRatio
  const thumbLeft = Math.min(
    trackWidth - thumbSize,
    Math.max(0, filledWidth - thumbSize / 2),
  )
  const trackRowHeight = Math.max(trackHeight, thumbSize)

  const trackNode = (
    <View
      className='relative box-border overflow-visible'
      style={{
        width: `${trackWidth}px`,
        height: `${trackRowHeight}px`,
      }}
    >
      <View
        className='absolute left-0 box-border'
        style={{
          top: `${(trackRowHeight - trackHeight) / 2}px`,
          width: `${trackWidth}px`,
          height: `${trackHeight}px`,
          borderRadius: `${trackRadius}px`,
          backgroundColor: trackBackground,
        }}
      >
        <View
          className='absolute left-0 top-0 h-full'
          style={{
            width: `${filledWidth}px`,
            borderRadius: `${trackRadius}px`,
            backgroundColor: progressBackground,
          }}
        />
      </View>
      <View
        className='absolute box-border rounded-full'
        style={{
          left: `${thumbLeft}px`,
          top: `${(trackRowHeight - thumbSize) / 2}px`,
          width: `${thumbSize}px`,
          height: `${thumbSize}px`,
          backgroundColor: thumbColor,
        }}
      />
    </View>
  )

  if (timeLayout === 'above-combined') {
    return (
      <View className='box-border'>
        {showTimes ? (
          <Text
            className='block text-[11px] font-normal leading-normal text-[#f7f7f7]'
            style={{ marginBottom: `${timeGap}px` }}
          >
            {`${formatMediaTime(currentTime)} / ${formatMediaTime(duration)}`}
          </Text>
        ) : null}
        <View className='box-border flex flex-row items-center'>
          {trackNode}
          {fullscreenIcon ? (
            <View
              className='box-border flex shrink-0 items-center justify-center'
              style={{
                marginLeft: `${progressToFullscreenGap}px`,
                width: `${fullscreenButtonSize}px`,
                height: `${fullscreenButtonSize}px`,
              }}
              onClick={onFullscreenClick}
            >
              <Image
                className='block'
                style={{ width: `${fullscreenButtonSize}px`, height: `${fullscreenButtonSize}px` }}
                src={fullscreenIcon}
                mode='aspectFit'
              />
            </View>
          ) : null}
        </View>
      </View>
    )
  }

  return (
    <View className='box-border' style={{ width: `${trackWidth}px` }}>
      {trackNode}
      {showTimes ? (
        <View
          className='box-border flex w-full flex-row items-center justify-between'
          style={{ marginTop: `${timeGap}px` }}
        >
          <Text className='text-[11px] font-normal leading-normal' style={{ color: timeColor }}>
            {formatMediaTime(currentTime)}
          </Text>
          <Text className='text-[11px] font-normal leading-normal' style={{ color: timeColor }}>
            {formatMediaTime(duration)}
          </Text>
        </View>
      ) : null}
    </View>
  )
}
