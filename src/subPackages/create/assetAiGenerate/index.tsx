import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useEffect, useMemo, useRef, useState } from 'react'

import { AssetAiPromptEditPopup } from '@/components/AssetAiPromptEditPopup/AssetAiPromptEditPopup'
import { InsufficientPointsPopup } from '@/components/InsufficientPointsPopup/InsufficientPointsPopup'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { useInsufficientPoints } from '@/hooks/useInsufficientPoints'
import type { AssetParseItemType } from '@/constants/assetParseCopy'
import {
  ASSET_AI_GENERATE_PAGE,
  getAssetAiGenerateLabels,
} from '@/constants/assetAiGenerate'
import { ASSET_PARSE_EDIT_PAGE } from '@/constants/assetParseEdit'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

type PreviewState = 'idle' | 'generating' | 'done'

type GenerateResult = {
  id: string
}

function getProgressSteps(duration: number, stepCount: number) {
  const interval = duration / stepCount

  return Array.from({ length: stepCount }, (_, index) => ({
    at: Math.round(interval * (index + 1)),
    value: Math.min(99, Math.floor(((index + 1) / stepCount) * 100)),
  }))
}

export default function AssetAiGeneratePage() {
  const router = useRouter()
  const type = (router.params.type === 'scene' ? 'scene' : 'character') as AssetParseItemType
  const labels = useMemo(() => getAssetAiGenerateLabels(type), [type])

  const [prompt, setPrompt] = useState('')
  const [draftPrompt, setDraftPrompt] = useState('')
  const [promptEditVisible, setPromptEditVisible] = useState(false)
  const [previewState, setPreviewState] = useState<PreviewState>('idle')
  const [generateProgress, setGenerateProgress] = useState(0)
  const [generateSession, setGenerateSession] = useState(0)
  const [results, setResults] = useState<GenerateResult[]>([])
  const [selectedResultId, setSelectedResultId] = useState<string | null>(null)
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const pendingResultIdRef = useRef('')
  const {
    visible: insufficientPointsVisible,
    requiredPoints: insufficientRequiredPoints,
    remainingPoints,
    close: closeInsufficientPoints,
    tryRequirePoints,
  } = useInsufficientPoints()

  const {
    background,
    headerToContentGap,
    paddingX,
    contentWidth,
    promptInnerWidth,
    promptFieldHeight,
    promptFieldRadius,
    promptFieldBackground,
    promptFieldPaddingY,
    promptFieldPaddingX,
    promptToPreviewGap,
    previewHeight,
    previewRadius,
    previewBackground,
    previewIconWidth,
    previewIconHeight,
    previewIconToLabelGap,
    previewIcon,
    generatingAnimationSize,
    generatingAnimationToProgressGap,
    generatingDuration,
    generatingProgressStepCount,
    generatingAnimationImage,
    redrawButtonPaddingY,
    redrawButtonPaddingX,
    redrawButtonGap,
    redrawButtonRadius,
    redrawButtonBorderColor,
    redrawButtonBackground,
    redrawIconSize,
    redrawIcon,
    previewToResultsGap,
    resultItemSize,
    resultItemRadius,
    resultItemGap,
    resultItemBackground,
    resultItemSelectedBorderColor,
    resultItemSelectedBorderWidth,
    resultSelectedIconSize,
    resultSelectedIconInset,
    resultSelectedIcon,
    resultPreviewBackground,
    scrollAreaTopOffset,
    footerAreaHeight,
    footerAreaBackground,
    footerBottom,
    confirmButtonHeight,
    confirmButtonRadius,
    confirmButtonActiveBackground,
    confirmButtonDisabledOpacity,
    generatePoints,
  } = ASSET_AI_GENERATE_PAGE

  const scrollHeight = `calc(100vh - ${scrollAreaTopOffset}px - ${footerAreaHeight}px)`
  const canConfirm = prompt.trim().length > 0 && results.length > 0

  useEffect(() => {
    if (generateSession === 0) {
      return
    }

    setGenerateProgress(0)
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    const steps = getProgressSteps(generatingDuration, generatingProgressStepCount)
    steps.forEach((step) => {
      const timer = setTimeout(() => {
        setGenerateProgress(step.value)
      }, step.at)
      timersRef.current.push(timer)
    })

    const resultId = `result-${generateSession}`
    pendingResultIdRef.current = resultId

    const completeTimer = setTimeout(() => {
      setGenerateProgress(100)
      setResults((prev) => [...prev, { id: pendingResultIdRef.current }])
      setSelectedResultId(pendingResultIdRef.current)
      setPreviewState('done')
    }, generatingDuration)
    timersRef.current.push(completeTimer)

    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [generateSession, generatingDuration, generatingProgressStepCount])

  const openPromptEdit = () => {
    setDraftPrompt(prompt)
    setPromptEditVisible(true)
  }

  const startGenerate = () => {
    setPreviewState('generating')
    setGenerateSession((prev) => prev + 1)
  }

  const handleGenerate = () => {
    if (!draftPrompt.trim()) {
      void Taro.showToast({ title: labels.promptEditPlaceholder, icon: 'none' })
      return
    }

    tryRequirePoints(generatePoints, () => {
      setPrompt(draftPrompt.trim())
      setPromptEditVisible(false)
      startGenerate()
    })
  }

  const handleRedraw = () => {
    if (!prompt.trim()) {
      return
    }

    tryRequirePoints(generatePoints, startGenerate)
  }

  const handleConfirm = () => {
    if (!canConfirm) {
      return
    }

    Taro.eventCenter.trigger(ASSET_PARSE_EDIT_PAGE.imageSelectedEvent, {
      imageUrl: CREATE_STORY_ASSETS_STEP.icons.itemCover,
    })

    void Taro.navigateBack()
  }

  const renderPreviewContent = () => {
    if (previewState === 'generating') {
      return (
        <>
          <Image
            className='block'
            style={{
              width: `${generatingAnimationSize}px`,
              height: `${generatingAnimationSize}px`,
            }}
            src={generatingAnimationImage}
            mode='aspectFit'
          />
          <Text
            className='self-stretch text-center text-[13px] font-medium leading-normal text-[#f7f7f7]'
            style={{ marginTop: `${generatingAnimationToProgressGap}px` }}
          >
            {labels.generatingLabel} {generateProgress}%
          </Text>
        </>
      )
    }

    if (previewState === 'done' && selectedResultId) {
      return null
    }

    return (
      <>
        <Image
          className='block'
          style={{
            width: `${previewIconWidth}px`,
            height: `${previewIconHeight}px`,
          }}
          src={previewIcon}
          mode='aspectFit'
        />
        <Text
          className='text-[13px] font-normal leading-[20.8px] text-[#ffffff]'
          style={{ marginTop: `${previewIconToLabelGap}px` }}
        >
          {labels.previewPending}
        </Text>
      </>
    )
  }

  const showRedrawButton = previewState === 'done' && results.length > 0
  const previewBackgroundColor =
    previewState === 'done' && selectedResultId ? resultPreviewBackground : previewBackground

  return (
    <SecondaryPageLayout
      title={labels.title}
      backgroundColor={background}
      headerToContentGap={headerToContentGap}
    >
      <ScrollView
        scrollY
        showScrollbar={false}
        className='box-border w-full'
        style={{ height: scrollHeight, backgroundColor: background }}
        bounces={false}
      >
          <View
            className='box-border w-full'
            style={{
              paddingLeft: `${paddingX}px`,
              paddingRight: `${paddingX}px`,
              paddingBottom: '16px',
            }}
          >
            <Text className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'>
              {labels.promptLabel}
            </Text>
            <View
              className='box-border'
              style={{
                marginTop: '12px',
                width: `${contentWidth}px`,
                height: `${promptFieldHeight}px`,
                borderRadius: `${promptFieldRadius}px`,
                backgroundColor: promptFieldBackground,
                padding: `${promptFieldPaddingY}px ${promptFieldPaddingX}px`,
              }}
              onClick={openPromptEdit}
            >
              <Text
                className='text-[13px] font-normal leading-normal'
                style={{
                  width: `${promptInnerWidth}px`,
                  color: prompt.trim() ? '#f7f7f7' : '#a5a5a5',
                }}
              >
                {prompt.trim() || labels.promptPlaceholder}
              </Text>
            </View>

            <View style={{ marginTop: `${promptToPreviewGap}px` }}>
              <View
                className='box-border flex w-full flex-row items-center justify-between'
                style={{ width: `${contentWidth}px` }}
              >
                <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>
                  {labels.previewLabel}
                </Text>
                {showRedrawButton ? (
                  <View
                    className='box-border flex shrink-0 flex-row items-center'
                    style={{
                      padding: `${redrawButtonPaddingY}px ${redrawButtonPaddingX}px`,
                      gap: `${redrawButtonGap}px`,
                      borderRadius: `${redrawButtonRadius}px`,
                      border: `1px solid ${redrawButtonBorderColor}`,
                      backgroundColor: redrawButtonBackground,
                    }}
                    onClick={handleRedraw}
                  >
                    <Image
                      className='block shrink-0'
                      style={{ width: `${redrawIconSize}px`, height: `${redrawIconSize}px` }}
                      src={redrawIcon}
                      mode='aspectFit'
                    />
                    <Text className='text-[11px] font-normal leading-normal text-[#ffffff]'>
                      {labels.redrawLabel}
                    </Text>
                  </View>
                ) : null}
              </View>
              <View
                className='box-border flex flex-col items-center justify-center'
                style={{
                  marginTop: '12px',
                  width: `${contentWidth}px`,
                  height: `${previewHeight}px`,
                  borderRadius: `${previewRadius}px`,
                  backgroundColor: previewBackgroundColor,
                }}
              >
                {renderPreviewContent()}
              </View>

              {results.length > 0 ? (
                <View
                  className='box-border flex w-full flex-row flex-wrap'
                  style={{
                    marginTop: `${previewToResultsGap}px`,
                    width: `${contentWidth}px`,
                    gap: `${resultItemGap}px`,
                  }}
                >
                  {results.map((result) => {
                    const selected = selectedResultId === result.id

                    return (
                      <View
                        key={result.id}
                        className='relative box-border shrink-0 overflow-hidden'
                        style={{
                          width: `${resultItemSize}px`,
                          height: `${resultItemSize}px`,
                          borderRadius: `${resultItemRadius}px`,
                          backgroundColor: resultItemBackground,
                          border: `${resultItemSelectedBorderWidth}px solid ${
                            selected ? resultItemSelectedBorderColor : 'transparent'
                          }`,
                        }}
                        onClick={() => {
                          setSelectedResultId(result.id)
                          setPreviewState('done')
                        }}
                      >
                        {selected ? (
                          <Image
                            className='absolute block'
                            style={{
                              top: `${resultSelectedIconInset}px`,
                              right: `${resultSelectedIconInset}px`,
                              width: `${resultSelectedIconSize}px`,
                              height: `${resultSelectedIconSize}px`,
                            }}
                            src={resultSelectedIcon}
                            mode='aspectFit'
                          />
                        ) : null}
                      </View>
                    )
                  })}
                </View>
              ) : null}
            </View>
          </View>
        </ScrollView>

      <View
        className='fixed bottom-0 left-0 z-10 box-border w-full'
        style={{ height: `${footerAreaHeight}px`, backgroundColor: footerAreaBackground }}
      >
        <View
          className='absolute left-0 box-border flex w-full justify-center px-[16px]'
          style={{ bottom: `${footerBottom}px` }}
        >
          <View
            className='box-border flex items-center justify-center'
            style={{
              width: `${contentWidth}px`,
              height: `${confirmButtonHeight}px`,
              borderRadius: `${confirmButtonRadius}px`,
              backgroundColor: confirmButtonActiveBackground,
              opacity: canConfirm ? 1 : confirmButtonDisabledOpacity,
            }}
            onClick={handleConfirm}
          >
            <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>
              {labels.confirmLabel}
            </Text>
          </View>
        </View>
      </View>

      <AssetAiPromptEditPopup
        visible={promptEditVisible}
        value={draftPrompt}
        placeholder={labels.promptEditPlaceholder}
        title={labels.promptEditTitle}
        consumeLabel={labels.consumeLabel}
        generateLabel={labels.generateLabel}
        generatePoints={generatePoints}
        onClose={() => setPromptEditVisible(false)}
        onChange={setDraftPrompt}
        onGenerate={handleGenerate}
      />

      <InsufficientPointsPopup
        visible={insufficientPointsVisible}
        remainingPoints={remainingPoints}
        requiredPoints={insufficientRequiredPoints}
        onClose={closeInsufficientPoints}
      />
    </SecondaryPageLayout>
  )
}
