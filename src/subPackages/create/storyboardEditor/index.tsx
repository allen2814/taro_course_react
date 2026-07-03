import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useEffect, useMemo, useRef, useState } from 'react'

import { InsufficientPointsPopup } from '@/components/InsufficientPointsPopup/InsufficientPointsPopup'
import { HistoryRecordPreviewSheet } from '@/components/HistoryRecordPreviewSheet/HistoryRecordPreviewSheet'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { SelectArtStylePopup } from '@/components/SelectArtStylePopup/SelectArtStylePopup'
import { StoryboardDescriptionControls } from '@/components/StoryboardDescriptionControls/StoryboardDescriptionControls'
import { StoryboardDescriptionEditSheet } from '@/components/StoryboardDescriptionEditSheet/StoryboardDescriptionEditSheet'
import { StoryboardEditorPreview } from '@/components/StoryboardEditorPreview/StoryboardEditorPreview'
import { StoryboardEditorSpinIcon } from '@/components/StoryboardEditorSpinIcon/StoryboardEditorSpinIcon'
import {
  createDefaultStoryboardGenerateSettings,
  StoryboardGenerateSettingsSheet,
  type StoryboardGenerateSettings,
} from '@/components/StoryboardGenerateSettingsSheet/StoryboardGenerateSettingsSheet'
import { StoryboardHistoryRecordPickerSheet } from '@/components/StoryboardHistoryRecordPickerSheet/StoryboardHistoryRecordPickerSheet'
import { StoryboardHistoryRecordSheet } from '@/components/StoryboardHistoryRecordSheet/StoryboardHistoryRecordSheet'
import { StoryboardMentionPickerSheet } from '@/components/StoryboardMentionPickerSheet/StoryboardMentionPickerSheet'
import {
  handleStoryboardReferenceAddAction,
  StoryboardReferenceAddActionSheet,
} from '@/components/StoryboardReferenceAddActionSheet/StoryboardReferenceAddActionSheet'
import { StoryboardTitleEditPopup } from '@/components/StoryboardTitleEditPopup/StoryboardTitleEditPopup'
import { useInsufficientPoints } from '@/hooks/useInsufficientPoints'
import { formatStoryboardIndex } from '@/constants/createStoryStoryboard'
import { getArtStyleById, type ArtStyleOption } from '@/constants/createStory'
import {
  decodeStoryboardEditorTitle,
  formatStoryboardGenerateTag,
  getStoryboardEditorProgressSteps,
  getStoryboardGenerateRequiredPoints,
  getStoryboardVideoGenerateRequiredPoints,
  STORYBOARD_EDITOR_PAGE,
  type StoryboardEditorPreviewStatus,
  type StoryboardEditorTabKey,
  type StoryboardHistoryRecordItem,
  type StoryboardReferenceAddActionKey,
} from '@/constants/storyboardEditor'

type TabPreviewState = {
  status: StoryboardEditorPreviewStatus
  progress: number
  resultImageUrl?: string
}

function createEmptyPreviewState(): TabPreviewState {
  return { status: 'empty', progress: 0 }
}

function OutlineActionButton({
  label,
  icon,
  spinning = false,
  onClick,
}: {
  label: string
  icon: string
  spinning?: boolean
  onClick?: () => void
}) {
  const {
    headerActionPaddingY,
    headerActionPaddingX,
    headerActionGap,
    headerActionRadius,
    headerActionIconSize,
    headerActionBorderColor,
  } = STORYBOARD_EDITOR_PAGE

  return (
    <View
      className='box-border flex shrink-0 flex-row items-center'
      style={{
        padding: `${headerActionPaddingY}px ${headerActionPaddingX}px`,
        gap: `${headerActionGap}px`,
        borderRadius: `${headerActionRadius}px`,
        border: `1px solid ${headerActionBorderColor}`,
      }}
      onClick={onClick}
    >
      <StoryboardEditorSpinIcon src={icon} size={headerActionIconSize} spinning={spinning} />
      <Text className='text-[13px] font-normal leading-normal text-[#f7f7f7]'>{label}</Text>
    </View>
  )
}

function RedrawOutlineButton({
  label,
  spinning,
  onClick,
}: {
  label: string
  spinning?: boolean
  onClick?: () => void
}) {
  const { storyboardVideo } = STORYBOARD_EDITOR_PAGE

  return (
    <View
      className='box-border flex shrink-0 flex-row items-center border border-solid'
      style={{
        padding: `${storyboardVideo.redrawButtonPaddingY}px ${storyboardVideo.redrawButtonPaddingX}px`,
        gap: `${storyboardVideo.redrawButtonGap}px`,
        borderRadius: `${storyboardVideo.redrawButtonRadius}px`,
        borderColor: storyboardVideo.redrawButtonBorderColor,
      }}
      onClick={onClick}
    >
      <StoryboardEditorSpinIcon
        src={storyboardVideo.redrawIcon}
        size={storyboardVideo.redrawIconSize}
        spinning={spinning}
      />
      <Text className='text-[13px] font-normal leading-normal text-[#f7f7f7]'>{label}</Text>
    </View>
  )
}

function EditorTabBar({
  activeTab,
  onChange,
}: {
  activeTab: StoryboardEditorTabKey
  onChange: (tab: StoryboardEditorTabKey) => void
}) {
  const {
    paddingX,
    tabBarWidth,
    tabBarHeight,
    tabBarRadius,
    tabBarBackground,
    tabBarPadding,
    tabItemRadius,
    tabs,
    tabActiveBackground,
    tabActiveTextColor,
    tabInactiveTextColor,
  } = STORYBOARD_EDITOR_PAGE

  return (
    <View
      className='box-border w-full'
      style={{ paddingLeft: `${paddingX}px`, paddingRight: `${paddingX}px` }}
    >
      <View
        className='box-border flex w-full flex-row items-center'
        style={{
          width: `${tabBarWidth}px`,
          maxWidth: '100%',
          height: `${tabBarHeight}px`,
          padding: `${tabBarPadding}px`,
          borderRadius: `${tabBarRadius}px`,
          backgroundColor: tabBarBackground,
        }}
      >
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab

          return (
            <View
              key={tab.key}
              className='box-border flex min-h-0 min-w-0 flex-1 items-center justify-center'
              style={{
                height: '100%',
                borderRadius: `${tabItemRadius}px`,
                backgroundColor: isActive ? tabActiveBackground : 'transparent',
              }}
              onClick={() => onChange(tab.key)}
            >
              <Text
                className='text-center text-[15px] leading-normal'
                style={{
                  color: isActive ? tabActiveTextColor : tabInactiveTextColor,
                  fontWeight: isActive ? 700 : 500,
                }}
              >
                {tab.label}
              </Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}

function EditorFilmstrip({
  frames,
  onAddFrame,
}: {
  frames: Array<{ id: string; index: number; isActive: boolean }>
  onAddFrame: (afterIndex: number) => void
}) {
  const {
    footerAreaHeight,
    footerAreaBackground,
    footerPaddingTop,
    footerPaddingX,
    footerPaddingBottom,
    frameSize,
    frameRadius,
    frameBackground,
    frameActiveBorderColor,
    frameActiveBorderWidth,
    frameInactiveBorderColor,
    frameBadgeSize,
    frameBadgeActiveColor,
    frameBadgeInactiveColor,
    framePendingTextColor,
    frameAddIconSize,
    frameToAddGap,
    icons,
  } = STORYBOARD_EDITOR_PAGE

  return (
    <View
      className='fixed bottom-0 left-0 z-10 box-border w-full'
      style={{
        height: `${footerAreaHeight}px`,
        backgroundColor: footerAreaBackground,
        paddingTop: `${footerPaddingTop}px`,
        paddingLeft: `${footerPaddingX}px`,
        paddingRight: `${footerPaddingX}px`,
        paddingBottom: `${footerPaddingBottom}px`,
      }}
    >
      <ScrollView scrollX enhanced showScrollbar={false} className='box-border w-full'>
        <View className='box-border flex flex-row items-center'>
          {frames.map((frame, index) => (
            <View key={frame.id} className='box-border flex shrink-0 flex-row items-center'>
              <View
                className='relative box-border flex items-center justify-center'
                style={{
                  width: `${frameSize}px`,
                  height: `${frameSize}px`,
                  borderRadius: `${frameRadius}px`,
                  border: `${frameActiveBorderWidth}px solid ${
                    frame.isActive ? frameActiveBorderColor : frameInactiveBorderColor
                  }`,
                  backgroundColor: frameBackground,
                }}
              >
                <View
                  className='absolute box-border flex items-center justify-center'
                  style={{
                    left: 0,
                    bottom: 0,
                    width: `${frameBadgeSize}px`,
                    height: `${frameBadgeSize}px`,
                    borderRadius: `${frameBadgeSize / 2}px`,
                    backgroundColor: frame.isActive
                      ? frameBadgeActiveColor
                      : frameBadgeInactiveColor,
                  }}
                >
                  <Text className='text-[9px] font-medium leading-none text-[#f7f7f7]'>
                    {frame.index}
                  </Text>
                </View>
                <Text
                  className='text-center text-[11px] font-normal leading-normal'
                  style={{ color: framePendingTextColor }}
                >
                  待生成
                </Text>
              </View>
              {index < frames.length - 1 ? (
                <View
                  className='box-border flex shrink-0 items-center justify-center'
                  style={{
                    width: `${frameToAddGap * 2 + frameAddIconSize}px`,
                    height: `${frameSize}px`,
                  }}
                  onClick={() => onAddFrame(index)}
                >
                  <Image
                    className='block'
                    style={{ width: `${frameAddIconSize}px`, height: `${frameAddIconSize}px` }}
                    src={icons.frameAdd}
                    mode='aspectFit'
                  />
                </View>
              ) : null}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

export default function StoryboardEditorPage() {
  const router = useRouter()
  const storyboardIndex = Number(router.params.index ?? 1)
  const initialTitle = decodeStoryboardEditorTitle(router.params.title)

  const [storyboardTitle, setStoryboardTitle] = useState(initialTitle)
  const [titleEditVisible, setTitleEditVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<StoryboardEditorTabKey>('referenceImage')
  const [imageDescription, setImageDescription] = useState('')
  const [videoDescription, setVideoDescription] = useState('')
  const [descriptionEditVisible, setDescriptionEditVisible] = useState(false)
  const [videoFullscreenVisible, setVideoFullscreenVisible] = useState(false)
  const [generateSettingsVisible, setGenerateSettingsVisible] = useState(false)
  const [mentionPickerVisible, setMentionPickerVisible] = useState(false)
  const [referenceAddSheetVisible, setReferenceAddSheetVisible] = useState(false)
  const [historyRecordPickerVisible, setHistoryRecordPickerVisible] = useState(false)
  const [historyRecordSheetVisible, setHistoryRecordSheetVisible] = useState(false)
  const [artStylePopupVisible, setArtStylePopupVisible] = useState(false)
  const [imagePreview, setImagePreview] = useState<TabPreviewState>(() => createEmptyPreviewState())
  const [videoPreview, setVideoPreview] = useState<TabPreviewState>(() => createEmptyPreviewState())
  const generateTimersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const {
    visible: insufficientPointsVisible,
    requiredPoints: insufficientRequiredPoints,
    remainingPoints,
    close: closeInsufficientPoints,
    tryRequirePoints,
  } = useInsufficientPoints()
  const [generateSettings, setGenerateSettings] = useState<StoryboardGenerateSettings>(() =>
    createDefaultStoryboardGenerateSettings(),
  )
  const [frames] = useState(() => [...STORYBOARD_EDITOR_PAGE.mockFrames])

  const tagText = formatStoryboardGenerateTag(
    generateSettings.aspectRatio,
    generateSettings.resolution,
    generateSettings.imageCount,
  )
  const selectedArtStyle = getArtStyleById(generateSettings.artStyleId)
  const isVideoTab = activeTab === 'storyboardVideo'
  const currentDescription = isVideoTab ? videoDescription : imageDescription
  const setCurrentDescription = isVideoTab ? setVideoDescription : setImageDescription
  const currentPreview = isVideoTab ? videoPreview : imagePreview
  const isGenerating = currentPreview.status === 'generating'
  const previewSectionTitle = isVideoTab
    ? STORYBOARD_EDITOR_PAGE.storyboardVideo.sectionTitle
    : STORYBOARD_EDITOR_PAGE.referenceImagePreview.sectionTitle
  const descriptionSectionTitle = isVideoTab
    ? STORYBOARD_EDITOR_PAGE.storyboardVideo.descriptionTitle
    : STORYBOARD_EDITOR_PAGE.referenceImagePreview.descriptionTitle
  const descriptionPlaceholder = isVideoTab
    ? STORYBOARD_EDITOR_PAGE.storyboardVideo.descriptionPlaceholder
    : STORYBOARD_EDITOR_PAGE.descriptionPlaceholder

  useEffect(() => {
    return () => {
      generateTimersRef.current.forEach(clearTimeout)
    }
  }, [])

  const openGenerateSettings = () => {
    if (isGenerating) {
      return
    }
    setDescriptionEditVisible(false)
    setMentionPickerVisible(false)
    setGenerateSettings((prev) => ({ ...prev, description: imageDescription }))
    setGenerateSettingsVisible(true)
  }

  const openMentionPicker = () => {
    if (isGenerating) {
      return
    }
    setDescriptionEditVisible(false)
    setGenerateSettingsVisible(false)
    setMentionPickerVisible(true)
  }

  const openReferenceAddSheet = () => {
    if (isGenerating) {
      return
    }
    setReferenceAddSheetVisible(true)
  }

  const openArtStylePicker = () => {
    if (isGenerating) {
      return
    }
    setArtStylePopupVisible(true)
  }

  const openVideoModelSettings = () => {
    if (isGenerating) {
      return
    }
    void Taro.showToast({ title: 'Seedance 2.0 Pro', icon: 'none' })
  }

  const handleArtStyleSelect = (style: ArtStyleOption) => {
    setGenerateSettings((prev) => ({ ...prev, artStyleId: style.id }))
  }

  const runGenerateSimulation = (tab: StoryboardEditorTabKey) => {
    const setPreview = tab === 'storyboardVideo' ? setVideoPreview : setImagePreview
    const { generatingDuration, generatingProgressStepCount, referenceImagePreview } =
      STORYBOARD_EDITOR_PAGE

    generateTimersRef.current.forEach(clearTimeout)
    generateTimersRef.current = []

    setPreview({ status: 'generating', progress: 0 })

    const steps = getStoryboardEditorProgressSteps(generatingDuration, generatingProgressStepCount)
    steps.forEach((step) => {
      const timer = setTimeout(() => {
        setPreview((prev) =>
          prev.status === 'generating' ? { ...prev, progress: step.value } : prev,
        )
      }, step.at)
      generateTimersRef.current.push(timer)
    })

    const completeTimer = setTimeout(() => {
      setPreview({
        status: 'done',
        progress: 100,
        resultImageUrl: referenceImagePreview.mockResultImage,
      })
    }, generatingDuration)
    generateTimersRef.current.push(completeTimer)
  }

  const handleGenerate = (sourceDescription?: string) => {
    if (isGenerating) {
      return
    }

    const nextDescription = sourceDescription ?? currentDescription
    if (!nextDescription.trim()) {
      void Taro.showToast({ title: '请先输入描述', icon: 'none' })
      return
    }

    if (sourceDescription !== undefined) {
      setCurrentDescription(sourceDescription)
    }

    const requiredPoints = isVideoTab
      ? getStoryboardVideoGenerateRequiredPoints()
      : getStoryboardGenerateRequiredPoints(generateSettings.imageCount)

    tryRequirePoints(requiredPoints, () => {
      setDescriptionEditVisible(false)
      runGenerateSimulation(activeTab)
    })
  }

  const handleReferenceAddAction = (action: StoryboardReferenceAddActionKey) => {
    if (action === 'history') {
      setHistoryRecordPickerVisible(true)
      return
    }

    handleStoryboardReferenceAddAction(action)
  }

  const handleMentionPickerChange = (nextDescription: string) => {
    setCurrentDescription(nextDescription)
    if (!isVideoTab) {
      setGenerateSettings((prev) => ({ ...prev, description: nextDescription }))
    }
  }

  const handleGenerateSettingsChange = (next: StoryboardGenerateSettings) => {
    setGenerateSettings(next)
    setImageDescription(next.description)
  }

  const editorVideoPreviewItem = useMemo<StoryboardHistoryRecordItem>(
    () => ({
      id: 'editor-video-preview',
      type: 'video',
      cover: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoCover,
      mediaUrl: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoUrl,
      duration: '00:07',
    }),
    [],
  )

  const pageTitle = useMemo(
    () => `${formatStoryboardIndex(storyboardIndex)} ${storyboardTitle}`,
    [storyboardIndex, storyboardTitle],
  )

  const {
    background,
    headerToTabsGap,
    backLabel,
    backLabelGap,
    titleIconSize,
    titleIconGap,
    paddingX,
    tabsToContentGap,
    contentWidth,
    previewTitleToPanelGap,
    panelHeight,
    panelRadius,
    panelBackground,
    descriptionSectionTopGap,
    descriptionTitleToPanelGap,
    descriptionPanelPaddingY,
    descriptionPanelPaddingX,
    descriptionPlaceholderColor,
    descriptionControlsTopGap,
    descriptionControlsHeight,
    retentionNoteTopGap,
    scrollAreaTopOffset,
    footerAreaHeight,
    icons,
  } = STORYBOARD_EDITOR_PAGE

  const scrollMaxHeight = `calc(100vh - ${scrollAreaTopOffset}px - ${footerAreaHeight}px)`

  const handleHistory = () => {
    setHistoryRecordSheetVisible(true)
  }

  const handleAddFrame = (afterIndex: number) => {
    void Taro.showToast({ title: `在第${afterIndex + 1}帧后添加`, icon: 'none' })
  }

  const redrawLabel = isGenerating ? '重绘中' : '重绘'

  return (
    <SecondaryPageLayout
      title={pageTitle}
      backgroundColor={background}
      headerToContentGap={headerToTabsGap}
      backLabel={backLabel}
      backLabelGap={backLabelGap}
      titleIcon={icons.title}
      titleIconSize={titleIconSize}
      titleIconGap={titleIconGap}
      onTitleClick={() => setTitleEditVisible(true)}
    >
      <EditorTabBar activeTab={activeTab} onChange={setActiveTab} />

      <ScrollView
        scrollY
        enhanced
        showScrollbar={false}
        className='box-border w-full'
        style={{ maxHeight: scrollMaxHeight, marginTop: `${tabsToContentGap}px` }}
      >
        <View
          className='box-border w-full'
          style={{
            paddingLeft: `${paddingX}px`,
            paddingRight: `${paddingX}px`,
            paddingBottom: '16px',
          }}
        >
          <View className='box-border flex w-full flex-row items-center justify-between'>
            <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>
              {previewSectionTitle}
            </Text>
            <View className='box-border flex shrink-0 flex-row items-center gap-[8px]'>
              {isVideoTab ? (
                <RedrawOutlineButton
                  label={redrawLabel}
                  spinning={isGenerating}
                  onClick={handleGenerate}
                />
              ) : null}
              <OutlineActionButton
                label='历史生成记录'
                icon={icons.history}
                onClick={handleHistory}
              />
            </View>
          </View>

          <View style={{ marginTop: `${previewTitleToPanelGap}px` }}>
            <StoryboardEditorPreview
              mode={activeTab}
              status={currentPreview.status}
              generateProgress={currentPreview.progress}
              resultImageUrl={currentPreview.resultImageUrl}
              onFullscreenClick={() => setVideoFullscreenVisible(true)}
            />
          </View>

          <Text
            className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'
            style={{ marginTop: `${descriptionSectionTopGap}px` }}
          >
            {descriptionSectionTitle}
          </Text>

          <View
            className='relative box-border w-full overflow-hidden'
            style={{
              marginTop: `${descriptionTitleToPanelGap}px`,
              width: `${contentWidth}px`,
              height: `${panelHeight}px`,
              borderRadius: `${panelRadius}px`,
              backgroundColor: panelBackground,
              opacity: isGenerating ? STORYBOARD_EDITOR_PAGE.controlsDisabledOpacity : 1,
            }}
            onClick={() => {
              if (isGenerating) {
                return
              }
              setDescriptionEditVisible(true)
            }}
          >
            <Text
              className='box-border text-[13px] font-normal leading-normal'
              style={{
                height: `${panelHeight}px`,
                padding: `${descriptionPanelPaddingY}px ${descriptionPanelPaddingX}px`,
                paddingBottom: `${
                  descriptionPanelPaddingY +
                  descriptionControlsTopGap +
                  descriptionControlsHeight
                }px`,
                boxSizing: 'border-box',
                color: currentDescription.trim() ? '#f7f7f7' : descriptionPlaceholderColor,
              }}
            >
              {currentDescription.trim() || descriptionPlaceholder}
            </Text>

            <View
              className='absolute box-border'
              style={{
                left: `${descriptionPanelPaddingX}px`,
                right: `${descriptionPanelPaddingX}px`,
                bottom: `${descriptionPanelPaddingY}px`,
                height: `${descriptionControlsHeight}px`,
                pointerEvents: isGenerating ? 'none' : 'auto',
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <StoryboardDescriptionControls
                mode={activeTab}
                tagText={tagText}
                styleLabel={selectedArtStyle.label}
                isGenerating={isGenerating}
                onTagClick={openGenerateSettings}
                onStyleClick={openArtStylePicker}
                onMentionClick={openMentionPicker}
                onVideoModelClick={openVideoModelSettings}
                onGenerate={(nextDescription) => handleGenerate(nextDescription)}
              />
            </View>
          </View>

          <Text
            className='block text-center text-[11px] font-normal leading-normal text-[#8d8c91]'
            style={{ marginTop: `${retentionNoteTopGap}px` }}
          >
            超过7天的历史生成素材将被自动删除，请及时保存
          </Text>
        </View>
      </ScrollView>

      <EditorFilmstrip frames={frames} onAddFrame={handleAddFrame} />

      <StoryboardTitleEditPopup
        visible={titleEditVisible}
        value={storyboardTitle}
        onClose={() => setTitleEditVisible(false)}
        onConfirm={setStoryboardTitle}
      />

      <StoryboardDescriptionEditSheet
        visible={descriptionEditVisible}
        value={currentDescription}
        tagText={tagText}
        styleLabel={selectedArtStyle.label}
        mode={activeTab}
        isGenerating={isGenerating}
        onClose={() => setDescriptionEditVisible(false)}
        onChange={setCurrentDescription}
        onTagClick={openGenerateSettings}
        onStyleClick={openArtStylePicker}
        onMentionClick={openMentionPicker}
        onAddClick={openReferenceAddSheet}
        onVideoModelClick={openVideoModelSettings}
        onGenerate={handleGenerate}
      />

      <StoryboardGenerateSettingsSheet
        visible={generateSettingsVisible}
        settings={{ ...generateSettings, description: imageDescription }}
        onClose={() => setGenerateSettingsVisible(false)}
        onChange={handleGenerateSettingsChange}
        onOpenArtStylePicker={openArtStylePicker}
        onMentionClick={openMentionPicker}
        onAddClick={openReferenceAddSheet}
        onGenerate={handleGenerate}
      />

      <StoryboardMentionPickerSheet
        visible={mentionPickerVisible}
        value={currentDescription}
        tagText={tagText}
        styleLabel={selectedArtStyle.label}
        mode={activeTab}
        isGenerating={isGenerating}
        onClose={() => setMentionPickerVisible(false)}
        onChange={handleMentionPickerChange}
        onTagClick={openGenerateSettings}
        onStyleClick={openArtStylePicker}
        onAddClick={openReferenceAddSheet}
        onGenerate={handleGenerate}
      />

      <StoryboardReferenceAddActionSheet
        visible={referenceAddSheetVisible}
        onClose={() => setReferenceAddSheetVisible(false)}
        onSelect={handleReferenceAddAction}
      />

      <StoryboardHistoryRecordPickerSheet
        visible={historyRecordPickerVisible}
        onClose={() => setHistoryRecordPickerVisible(false)}
      />

      <StoryboardHistoryRecordSheet
        visible={historyRecordSheetVisible}
        onClose={() => setHistoryRecordSheetVisible(false)}
      />

      <SelectArtStylePopup
        visible={artStylePopupVisible}
        selectedId={generateSettings.artStyleId}
        locked={false}
        zIndex={10003}
        onClose={() => setArtStylePopupVisible(false)}
        onSelect={handleArtStyleSelect}
      />

      <InsufficientPointsPopup
        visible={insufficientPointsVisible}
        remainingPoints={remainingPoints}
        requiredPoints={insufficientRequiredPoints}
        onClose={closeInsufficientPoints}
      />

      <HistoryRecordPreviewSheet
        visible={videoFullscreenVisible}
        variant='editorFullscreen'
        item={editorVideoPreviewItem}
        onClose={() => setVideoFullscreenVisible(false)}
      />
    </SecondaryPageLayout>
  )
}
