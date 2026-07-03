import { Image, Text, View } from '@tarojs/components'
import { useEffect, useRef, useState } from 'react'

import { CreateStoryPreviewDoneSection } from '@/components/CreateStoryPreviewDoneSection/CreateStoryPreviewDoneSection'
import { MediaProgressBar } from '@/components/MediaProgressBar/MediaProgressBar'
import {
  CREATE_STORY_PREVIEW_STEP,
  getFilmComposeProgressSteps,
  type FilmPreviewDownloadOptionKey,
} from '@/constants/createStoryPreview'

type CreateStoryPreviewStepProps = {
  generateKey?: number
  synthesized?: boolean
  selectedDownloads: FilmPreviewDownloadOptionKey[]
  downloadProcessing: boolean
  saveProcessing: boolean
  onSynthesizingComplete?: () => void
  onToggleDownload: (key: FilmPreviewDownloadOptionKey) => void
  onSaveExit: () => void
  onFullscreenClick?: () => void
}

export function CreateStoryPreviewStep({
  generateKey = 0,
  synthesized = false,
  selectedDownloads,
  downloadProcessing,
  saveProcessing,
  onSynthesizingComplete,
  onToggleDownload,
  onSaveExit,
  onFullscreenClick,
}: CreateStoryPreviewStepProps) {
  const [progress, setProgress] = useState(synthesized ? 100 : 0)
  const [activeShotIndex, setActiveShotIndex] = useState(0)
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const onSynthesizingCompleteRef = useRef(onSynthesizingComplete)

  onSynthesizingCompleteRef.current = onSynthesizingComplete

  const {
    dividerToContentGap,
    paddingX,
    animationSize,
    animationGif,
    animationToProgressBarGap,
    progressLabelHeight,
    progressTrackHeight,
    progressTrackWidth,
    progressLabelGap,
    progressLabel,
    progressTip,
    generatingDuration,
    progressStepCount,
    footerAreaHeight,
    mockShots,
  } = CREATE_STORY_PREVIEW_STEP

  useEffect(() => {
    if (synthesized) {
      setProgress(100)
      return
    }

    setProgress(0)
    setActiveShotIndex(0)
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    const steps = getFilmComposeProgressSteps(generatingDuration, progressStepCount)
    steps.forEach((step) => {
      const timer = setTimeout(() => {
        setProgress(step.value)
      }, step.at)
      timersRef.current.push(timer)
    })

    const completeTimer = setTimeout(() => {
      setProgress(100)
      onSynthesizingCompleteRef.current?.()
    }, generatingDuration)
    timersRef.current.push(completeTimer)

    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [generateKey, synthesized, generatingDuration, progressStepCount])

  const progressBlockMarginTop =
    animationToProgressBarGap - progressLabelGap - progressLabelHeight - progressTrackHeight

  if (synthesized) {
    return (
      <CreateStoryPreviewDoneSection
        shots={[...mockShots]}
        activeShotIndex={activeShotIndex}
        selectedDownloads={selectedDownloads}
        downloadProcessing={downloadProcessing}
        saveProcessing={saveProcessing}
        onShotChange={setActiveShotIndex}
        onToggleDownload={onToggleDownload}
        onSaveExit={onSaveExit}
        onFullscreenClick={onFullscreenClick}
      />
    )
  }

  return (
    <View
      className='box-border flex w-full flex-col items-center'
      style={{
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
        minHeight: `calc(100vh - ${footerAreaHeight}px)`,
      }}
    >
      <Image
        className='block'
        style={{
          marginTop: `${dividerToContentGap}px`,
          width: `${animationSize}px`,
          height: `${animationSize}px`,
        }}
        src={animationGif}
        mode='aspectFit'
      />

      <View
        className='box-border'
        style={{
          marginTop: `${progressBlockMarginTop}px`,
          width: `${progressTrackWidth}px`,
        }}
      >
        <View
          className='box-border flex w-full flex-row items-center justify-between'
          style={{ marginBottom: `${progressLabelGap}px` }}
        >
          <Text className='text-[13px] font-medium leading-normal text-[#f7f7f7]'>
            {`${progressLabel} ${progress}%`}
          </Text>
          <Text className='text-[11px] font-normal leading-normal text-[#8d8c91]'>
            {progressTip}
          </Text>
        </View>
        <MediaProgressBar
          currentTime={progress}
          duration={100}
          trackWidth={progressTrackWidth}
          showTimes={false}
        />
      </View>
    </View>
  )
}
