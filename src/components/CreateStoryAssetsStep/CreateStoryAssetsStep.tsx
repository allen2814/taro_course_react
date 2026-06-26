import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'

import { CreateStoryAssetsResult } from '@/components/CreateStoryAssetsResult/CreateStoryAssetsResult'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

function getProgressSteps(duration: number, stepCount: number) {
  const interval = duration / stepCount

  return Array.from({ length: stepCount }, (_, index) => ({
    at: Math.round(interval * (index + 1)),
    value: Math.min(99, Math.floor(((index + 1) / stepCount) * 100)),
  }))
}

type CreateStoryAssetsStepProps = {
  parseKey?: number
  parsed?: boolean
  onParsingComplete?: () => void
  onParsingReset?: () => void
}

export function CreateStoryAssetsStep({
  parseKey = 0,
  parsed = false,
  onParsingComplete,
  onParsingReset,
}: CreateStoryAssetsStepProps) {
  const [progress, setProgress] = useState(parsed ? 100 : 0)
  const [isParsing, setIsParsing] = useState(!parsed)
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const onParsingCompleteRef = useRef(onParsingComplete)

  onParsingCompleteRef.current = onParsingComplete

  const {
    dividerToContentGap,
    paddingX,
    animationSize,
    animationToProgressGap,
    progressToTipGap,
    parsingDuration,
    progressStepCount,
    animationImage,
    progressTip,
  } = CREATE_STORY_ASSETS_STEP

  useEffect(() => {
    if (parsed) {
      setIsParsing(false)
      setProgress(100)
      return
    }

    setIsParsing(true)
    setProgress(0)
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    const steps = getProgressSteps(parsingDuration, progressStepCount)
    steps.forEach((step) => {
      const timer = setTimeout(() => {
        setProgress(step.value)
      }, step.at)
      timersRef.current.push(timer)
    })

    const completeTimer = setTimeout(() => {
      setProgress(100)
      setIsParsing(false)
      onParsingCompleteRef.current?.()
    }, parsingDuration)
    timersRef.current.push(completeTimer)

    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [parseKey, parsed, parsingDuration, progressStepCount])

  const handleReparse = () => {
    onParsingReset?.()
  }

  if (!isParsing) {
    return (
      <CreateStoryAssetsResult
        onGenerateAll={() => {
          void Taro.showToast({ title: '生成全部参考图', icon: 'none' })
        }}
        onReparse={handleReparse}
      />
    )
  }

  return (
    <View
      className='box-border flex w-full flex-col items-center justify-center'
      style={{
        marginTop: `${dividerToContentGap}px`,
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
        minHeight: '420px',
      }}
    >
      <Image
        className='block'
        style={{ width: `${animationSize}px`, height: `${animationSize}px` }}
        src={animationImage}
        mode='aspectFit'
      />

      <Text
        className='text-center text-[13px] font-medium leading-normal text-[#f7f7f7]'
        style={{ marginTop: `${animationToProgressGap}px` }}
      >
        资产解析中 {progress}%
      </Text>

      <Text
        className='text-center text-[11px] font-normal leading-normal text-[#8d8c91]'
        style={{ marginTop: `${progressToTipGap}px` }}
      >
        {progressTip}
      </Text>
    </View>
  )
}
