import { useCallback, useState } from 'react'
import { ScrollView, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { CreateStoryAssetsFooter } from '@/components/CreateStoryAssetsFooter/CreateStoryAssetsFooter'
import { CreateStoryAssetsStep } from '@/components/CreateStoryAssetsStep/CreateStoryAssetsStep'
import { CreateStoryBasicStep } from '@/components/CreateStoryBasicStep/CreateStoryBasicStep'
import { CreateStoryScriptFooter } from '@/components/CreateStoryScriptFooter/CreateStoryScriptFooter'
import { CreateStoryScriptStep } from '@/components/CreateStoryScriptStep/CreateStoryScriptStep'
import { CreateStoryStepButton } from '@/components/CreateStoryStepButton/CreateStoryStepButton'
import { CreateStoryStepTabs } from '@/components/CreateStoryStepTabs/CreateStoryStepTabs'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'
import { CreateStoryStoryboardFooter } from '@/components/CreateStoryStoryboardFooter/CreateStoryStoryboardFooter'
import { CreateStoryStoryboardStep } from '@/components/CreateStoryStoryboardStep/CreateStoryStoryboardStep'
import { InsufficientPointsPopup } from '@/components/InsufficientPointsPopup/InsufficientPointsPopup'
import { CREATE_STORY_STORYBOARD_STEP } from '@/constants/createStoryStoryboard'
import { useInsufficientPoints } from '@/hooks/useInsufficientPoints'
import {
  CREATE_STORY_PAGE,
  DEFAULT_ART_STYLE,
  getCreateStoryNextButtonLabel,
  type VideoAspectRatio,
} from '@/constants/createStory'

export default function CreateStoryPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [maxCompletedStep, setMaxCompletedStep] = useState(-1)
  const [filmName, setFilmName] = useState('')
  const [aspectRatio, setAspectRatio] = useState<VideoAspectRatio>('portrait')
  const [artStyleId, setArtStyleId] = useState(DEFAULT_ART_STYLE.id)
  const [artStyleLocked] = useState(false)
  const [scriptContent, setScriptContent] = useState('')
  const [assetsParsed, setAssetsParsed] = useState(false)
  const [assetsParseKey, setAssetsParseKey] = useState(0)
  const [storyboardGenerated, setStoryboardGenerated] = useState(false)
  const [storyboardGenerateKey, setStoryboardGenerateKey] = useState(0)
  const {
    visible: insufficientPointsVisible,
    requiredPoints: insufficientRequiredPoints,
    remainingPoints,
    close: closeInsufficientPoints,
    tryRequirePoints,
  } = useInsufficientPoints()

  const { footerButtonHeight, footerButtonBottom } = CREATE_STORY_PAGE
  const { footerBottom, analyzeButtonHeight } = CREATE_STORY_SCRIPT_STEP
  const { footerAreaHeight } = CREATE_STORY_ASSETS_STEP
  const { footerAreaHeight: storyboardFooterHeight } = CREATE_STORY_STORYBOARD_STEP
  const basicScrollBottomPadding = footerButtonHeight + footerButtonBottom + 16
  const scriptScrollBottomPadding = footerBottom + analyzeButtonHeight + 16
  const showAssetsFooter = activeStep === 2 && assetsParsed
  const showStoryboardFooter = activeStep === 3
  const footerScrollViewportOffset = showAssetsFooter
    ? footerAreaHeight
    : showStoryboardFooter
      ? storyboardFooterHeight
      : 0
  const scrollBottomPadding =
    activeStep === 1
      ? scriptScrollBottomPadding
      : showAssetsFooter || showStoryboardFooter
        ? 16
        : basicScrollBottomPadding
  const scrollMaxHeight = showStoryboardFooter
    ? `calc(100vh - ${storyboardFooterHeight}px)`
    : `calc(100vh - 180px - ${footerScrollViewportOffset}px)`

  const handleNext = () => {
    if (activeStep === 0 && !filmName.trim()) {
      void Taro.showToast({ title: '请输入短片名称', icon: 'none' })
      return
    }

    setMaxCompletedStep((prev) => Math.max(prev, activeStep))

    if (activeStep < CREATE_STORY_PAGE.steps.length - 1) {
      setActiveStep((prev) => prev + 1)
    }
  }

  const handleScriptPrev = () => {
    setActiveStep(0)
  }

  const handleScriptAnalyze = () => {
    if (!scriptContent.trim()) {
      return
    }

    tryRequirePoints(CREATE_STORY_SCRIPT_STEP.analyzePoints, () => {
      setMaxCompletedStep((prev) => Math.max(prev, 1))
      setAssetsParsed(false)
      setAssetsParseKey((prev) => prev + 1)
      if (activeStep < CREATE_STORY_PAGE.steps.length - 1) {
        setActiveStep(2)
      }
    })
  }

  const handleAssetsPrev = () => {
    setActiveStep(1)
  }

  const handleAssetsStoryboard = () => {
    tryRequirePoints(CREATE_STORY_ASSETS_STEP.storyboardPoints, () => {
      setMaxCompletedStep((prev) => Math.max(prev, 2))
      setStoryboardGenerated(false)
      setStoryboardGenerateKey((prev) => prev + 1)
      if (activeStep < CREATE_STORY_PAGE.steps.length - 1) {
        setActiveStep(3)
      }
    })
  }

  const handleStoryboardPrev = () => {
    setActiveStep(2)
  }

  const handleStoryboardGeneratingComplete = useCallback(() => {
    setStoryboardGenerated(true)
  }, [])

  const handleAssetsParsingReset = () => {
    setAssetsParsed(false)
    setAssetsParseKey((prev) => prev + 1)
  }

  const handleAssetsParsingComplete = useCallback(() => {
    setAssetsParsed(true)
  }, [])

  return (
    <SecondaryPageLayout
      title='短片制作'
      backgroundColor={CREATE_STORY_PAGE.background}
      headerToContentGap={CREATE_STORY_PAGE.headerToTabsGap}
    >
      <View className='box-border w-full'>
        <CreateStoryStepTabs
          activeStep={activeStep}
          maxCompletedStep={maxCompletedStep}
          onChange={setActiveStep}
        />

        <ScrollView
          scrollY
          enhanced
          showScrollbar={false}
          className='box-border w-full'
          style={{ maxHeight: scrollMaxHeight, paddingBottom: `${scrollBottomPadding}px` }}
        >
          {activeStep === 0 ? (
            <CreateStoryBasicStep
              filmName={filmName}
              aspectRatio={aspectRatio}
              artStyleId={artStyleId}
              artStyleLocked={artStyleLocked}
              onFilmNameChange={setFilmName}
              onAspectRatioChange={setAspectRatio}
              onArtStyleChange={(style) => setArtStyleId(style.id)}
            />
          ) : null}
          {activeStep === 1 ? (
            <CreateStoryScriptStep
              scriptContent={scriptContent}
              onScriptChange={setScriptContent}
            />
          ) : null}
          {activeStep === 2 ? (
            <CreateStoryAssetsStep
              parseKey={assetsParseKey}
              parsed={assetsParsed}
              onParsingComplete={handleAssetsParsingComplete}
              onParsingReset={handleAssetsParsingReset}
            />
          ) : null}
          {activeStep === 3 ? (
            <CreateStoryStoryboardStep
              generateKey={storyboardGenerateKey}
              generated={storyboardGenerated}
              onGeneratingComplete={handleStoryboardGeneratingComplete}
              onRegenerate={() => {
                tryRequirePoints(CREATE_STORY_STORYBOARD_STEP.regeneratePoints, () => {
                  setStoryboardGenerated(false)
                  setStoryboardGenerateKey((prev) => prev + 1)
                })
              }}
            />
          ) : null}
        </ScrollView>

        {activeStep === 0 ? (
          <CreateStoryStepButton
            label={getCreateStoryNextButtonLabel(activeStep)}
            onClick={handleNext}
          />
        ) : null}
        {activeStep === 1 ? (
          <CreateStoryScriptFooter
            hasContent={scriptContent.trim().length > 0}
            onPrev={handleScriptPrev}
            onAnalyze={handleScriptAnalyze}
          />
        ) : null}
        {activeStep === 2 && assetsParsed ? (
          <CreateStoryAssetsFooter
            onPrev={handleAssetsPrev}
            onStoryboard={handleAssetsStoryboard}
          />
        ) : null}
        {activeStep === 3 ? (
          <CreateStoryStoryboardFooter
            isTableGenerating={!storyboardGenerated}
            storyboardCount={CREATE_STORY_STORYBOARD_STEP.mockItems.length}
            onPrev={handleStoryboardPrev}
            onBatchGenerate={() => {
              tryRequirePoints(CREATE_STORY_STORYBOARD_STEP.batchGeneratePoints, () => {
                void Taro.showToast({ title: '批量生成分镜', icon: 'none' })
              })
            }}
          />
        ) : null}

        <InsufficientPointsPopup
          visible={insufficientPointsVisible}
          remainingPoints={remainingPoints}
          requiredPoints={insufficientRequiredPoints}
          onClose={closeInsufficientPoints}
        />
      </View>
    </SecondaryPageLayout>
  )
}
