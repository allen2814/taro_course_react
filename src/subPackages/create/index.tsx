import { useCallback, useEffect, useState } from 'react'
import { ScrollView, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { ComposeFilmConfirmPopup } from '@/components/ComposeFilmConfirmPopup/ComposeFilmConfirmPopup'
import { CreateStoryAssetsFooter } from '@/components/CreateStoryAssetsFooter/CreateStoryAssetsFooter'
import { CreateStoryAssetsStep } from '@/components/CreateStoryAssetsStep/CreateStoryAssetsStep'
import { CreateStoryBasicStep } from '@/components/CreateStoryBasicStep/CreateStoryBasicStep'
import { CreateStoryPreviewFooter } from '@/components/CreateStoryPreviewFooter/CreateStoryPreviewFooter'
import { CreateStoryPreviewStep } from '@/components/CreateStoryPreviewStep/CreateStoryPreviewStep'
import { CreateStoryScriptFooter } from '@/components/CreateStoryScriptFooter/CreateStoryScriptFooter'
import { CreateStoryScriptStep } from '@/components/CreateStoryScriptStep/CreateStoryScriptStep'
import { CreateStoryStepButton } from '@/components/CreateStoryStepButton/CreateStoryStepButton'
import { CreateStoryStepTabs } from '@/components/CreateStoryStepTabs/CreateStoryStepTabs'
import { HistoryRecordDownloadConfirmPopup } from '@/components/HistoryRecordDownloadConfirmPopup/HistoryRecordDownloadConfirmPopup'
import { HistoryRecordPreviewSheet } from '@/components/HistoryRecordPreviewSheet/HistoryRecordPreviewSheet'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'
import { CreateStoryStoryboardFooter } from '@/components/CreateStoryStoryboardFooter/CreateStoryStoryboardFooter'
import { CreateStoryStoryboardStep } from '@/components/CreateStoryStoryboardStep/CreateStoryStoryboardStep'
import { InsufficientPointsPopup } from '@/components/InsufficientPointsPopup/InsufficientPointsPopup'
import { CREATE_STORY_STORYBOARD_STEP } from '@/constants/createStoryStoryboard'
import {
  CREATE_STORY_PREVIEW_STEP,
  type ComposeFilmConfirmMode,
  type FilmPreviewDownloadOptionKey,
} from '@/constants/createStoryPreview'
import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'
import { useInsufficientPoints } from '@/hooks/useInsufficientPoints'
import { useCreateStoryPersist } from '@/hooks/useCreateStoryPersist'
import { isWifiNetwork } from '@/utils/historyRecordMedia'
import {
  CREATE_STORY_PAGE,
  getCreateStoryNextButtonLabel,
} from '@/constants/createStory'

export default function CreateStoryPage() {
  const { initialDraft, syncPersistState, persistNow } = useCreateStoryPersist()
  const [activeStep, setActiveStep] = useState(initialDraft.activeStep)
  const [maxCompletedStep, setMaxCompletedStep] = useState(initialDraft.maxCompletedStep)
  const [filmName, setFilmName] = useState(initialDraft.filmName)
  const [aspectRatio, setAspectRatio] = useState(initialDraft.aspectRatio)
  const [artStyleId, setArtStyleId] = useState(initialDraft.artStyleId)
  const [artStyleLocked] = useState(false)
  const [scriptContent, setScriptContent] = useState(initialDraft.scriptContent)
  const [assetsParsed, setAssetsParsed] = useState(initialDraft.assetsParsed)
  const [assetsParseKey, setAssetsParseKey] = useState(initialDraft.assetsParseKey)
  const [storyboardGenerated, setStoryboardGenerated] = useState(initialDraft.storyboardGenerated)
  const [storyboardGenerateKey, setStoryboardGenerateKey] = useState(initialDraft.storyboardGenerateKey)
  const [filmComposed, setFilmComposed] = useState(initialDraft.filmComposed)
  const [hasNewStoryboardsSinceCompose, setHasNewStoryboardsSinceCompose] = useState(
    initialDraft.hasNewStoryboardsSinceCompose,
  )
  const [composeConfirmVisible, setComposeConfirmVisible] = useState(false)
  const [composeConfirmMode, setComposeConfirmMode] = useState<ComposeFilmConfirmMode>('initial')
  const [previewGenerateKey, setPreviewGenerateKey] = useState(initialDraft.previewGenerateKey)
  const [previewSynthesized, setPreviewSynthesized] = useState(initialDraft.previewSynthesized)
  const [previewSelectedDownloads, setPreviewSelectedDownloads] = useState<
    FilmPreviewDownloadOptionKey[]
  >([])
  const [previewDownloadProcessing, setPreviewDownloadProcessing] = useState(false)
  const [previewSaveProcessing, setPreviewSaveProcessing] = useState(false)
  const [previewDownloadConfirmVisible, setPreviewDownloadConfirmVisible] = useState(false)
  const [previewFullscreenVisible, setPreviewFullscreenVisible] = useState(false)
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
  const { footerAreaHeight: previewFooterHeight } = CREATE_STORY_PREVIEW_STEP
  const basicScrollBottomPadding = footerButtonHeight + footerButtonBottom + 16
  const scriptScrollBottomPadding = footerBottom + analyzeButtonHeight + 16
  const showAssetsFooter = activeStep === 2 && assetsParsed
  const showStoryboardFooter = activeStep === 3
  const showPreviewFooter = activeStep === 4
  const footerScrollViewportOffset = showAssetsFooter
    ? footerAreaHeight
    : showStoryboardFooter
      ? storyboardFooterHeight
      : showPreviewFooter
        ? previewFooterHeight
        : 0
  const scrollBottomPadding =
    activeStep === 1
      ? scriptScrollBottomPadding
      : showAssetsFooter || showStoryboardFooter || showPreviewFooter
        ? 16
        : basicScrollBottomPadding
  const scrollMaxHeight =
    showStoryboardFooter || showPreviewFooter
      ? `calc(100vh - ${showPreviewFooter ? previewFooterHeight : storyboardFooterHeight}px)`
      : `calc(100vh - 180px - ${footerScrollViewportOffset}px)`

  useEffect(() => {
    syncPersistState({
      activeStep,
      maxCompletedStep,
      filmName,
      aspectRatio,
      artStyleId,
      scriptContent,
      assetsParsed,
      assetsParseKey,
      storyboardGenerated,
      storyboardGenerateKey,
      filmComposed,
      hasNewStoryboardsSinceCompose,
      previewGenerateKey,
      previewSynthesized,
    })
  }, [
    activeStep,
    maxCompletedStep,
    filmName,
    aspectRatio,
    artStyleId,
    scriptContent,
    assetsParsed,
    assetsParseKey,
    storyboardGenerated,
    storyboardGenerateKey,
    filmComposed,
    hasNewStoryboardsSinceCompose,
    previewGenerateKey,
    previewSynthesized,
    syncPersistState,
  ])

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

  const handleStoryboardChanged = useCallback(() => {
    if (filmComposed) {
      setHasNewStoryboardsSinceCompose(true)
    }
  }, [filmComposed])

  const handleComposeClick = () => {
    if (!storyboardGenerated) {
      return
    }

    setComposeConfirmMode(
      filmComposed && hasNewStoryboardsSinceCompose ? 'recompose' : 'initial',
    )
    setComposeConfirmVisible(true)
  }

  const handleComposeConfirm = () => {
    setComposeConfirmVisible(false)
    setMaxCompletedStep((prev) => Math.max(prev, 3))
    setPreviewSynthesized(false)
    setPreviewSelectedDownloads([])
    setPreviewDownloadProcessing(false)
    setPreviewSaveProcessing(false)
    setPreviewGenerateKey((prev) => prev + 1)
    setActiveStep(4)
  }

  const handlePreviewSynthesizingComplete = useCallback(() => {
    setPreviewSynthesized(true)
    setFilmComposed(true)
    setHasNewStoryboardsSinceCompose(false)
    setMaxCompletedStep((prev) => Math.max(prev, 4))
  }, [])

  const handlePreviewPrev = () => {
    setActiveStep(3)
  }

  const handleTogglePreviewDownload = (key: FilmPreviewDownloadOptionKey) => {
    if (previewDownloadProcessing || previewSaveProcessing) {
      return
    }

    setPreviewSelectedDownloads((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    )
  }

  const proceedPreviewDownload = () => {
    setPreviewDownloadProcessing(true)
    setPreviewSaveProcessing(true)

    setTimeout(() => {
      setPreviewDownloadProcessing(false)
      setPreviewSaveProcessing(false)
      void Taro.showToast({ title: '已保存到相册', icon: 'success' })
    }, 3000)
  }

  const handlePreviewDownload = async () => {
    if (
      !previewSynthesized ||
      previewSelectedDownloads.length === 0 ||
      previewDownloadProcessing ||
      previewSaveProcessing
    ) {
      return
    }

    const onWifi = await isWifiNetwork()
    if (!onWifi) {
      setPreviewDownloadConfirmVisible(true)
      return
    }

    proceedPreviewDownload()
  }

  const handlePreviewDownloadConfirm = () => {
    setPreviewDownloadConfirmVisible(false)
    proceedPreviewDownload()
  }

  const handlePreviewSaveExit = () => {
    if (previewDownloadProcessing || previewSaveProcessing) {
      return
    }

    persistNow()
    void Taro.navigateBack()
  }

  const previewFullscreenItem = {
    id: 'film-preview-fullscreen',
    type: 'video' as const,
    cover: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoCover,
    mediaUrl: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoUrl,
    duration: '00:07',
  }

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
              onStoryboardChanged={handleStoryboardChanged}
              onRegenerate={() => {
                tryRequirePoints(CREATE_STORY_STORYBOARD_STEP.regeneratePoints, () => {
                  setStoryboardGenerated(false)
                  setStoryboardGenerateKey((prev) => prev + 1)
                })
              }}
            />
          ) : null}
          {activeStep === 4 ? (
            <CreateStoryPreviewStep
              generateKey={previewGenerateKey}
              synthesized={previewSynthesized}
              selectedDownloads={previewSelectedDownloads}
              downloadProcessing={previewDownloadProcessing}
              saveProcessing={previewSaveProcessing}
              onSynthesizingComplete={handlePreviewSynthesizingComplete}
              onToggleDownload={handleTogglePreviewDownload}
              onSaveExit={handlePreviewSaveExit}
              onFullscreenClick={() => setPreviewFullscreenVisible(true)}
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
            canCompose={storyboardGenerated}
            onPrev={handleStoryboardPrev}
            onBatchGenerate={() => {
              tryRequirePoints(CREATE_STORY_STORYBOARD_STEP.batchGeneratePoints, () => {
                void Taro.showToast({ title: '批量生成分镜', icon: 'none' })
              })
            }}
            onCompose={handleComposeClick}
          />
        ) : null}
        {activeStep === 4 ? (
          <CreateStoryPreviewFooter
            isSynthesizing={!previewSynthesized}
            downloadEnabled={previewSelectedDownloads.length > 0}
            downloadProcessing={previewDownloadProcessing}
            onPrev={handlePreviewPrev}
            onDownload={handlePreviewDownload}
          />
        ) : null}

        <ComposeFilmConfirmPopup
          visible={composeConfirmVisible}
          mode={composeConfirmMode}
          onClose={() => setComposeConfirmVisible(false)}
          onConfirm={handleComposeConfirm}
        />

        <HistoryRecordDownloadConfirmPopup
          visible={previewDownloadConfirmVisible}
          title={CREATE_STORY_PREVIEW_STEP.downloadConfirmPopup.title}
          message={CREATE_STORY_PREVIEW_STEP.downloadConfirmPopup.message}
          cancelLabel={CREATE_STORY_PREVIEW_STEP.downloadConfirmPopup.cancelLabel}
          confirmLabel={CREATE_STORY_PREVIEW_STEP.downloadConfirmPopup.confirmLabel}
          onClose={() => setPreviewDownloadConfirmVisible(false)}
          onConfirm={handlePreviewDownloadConfirm}
        />

        <HistoryRecordPreviewSheet
          visible={previewFullscreenVisible}
          variant='editorFullscreen'
          item={previewFullscreenItem}
          onClose={() => setPreviewFullscreenVisible(false)}
        />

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
