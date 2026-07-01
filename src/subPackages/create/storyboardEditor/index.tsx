import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { InsufficientPointsPopup } from '@/components/InsufficientPointsPopup/InsufficientPointsPopup'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { SelectArtStylePopup } from '@/components/SelectArtStylePopup/SelectArtStylePopup'
import { useInsufficientPoints } from '@/hooks/useInsufficientPoints'
import { StoryboardDescriptionControls } from '@/components/StoryboardDescriptionControls/StoryboardDescriptionControls'
import { StoryboardDescriptionEditSheet } from '@/components/StoryboardDescriptionEditSheet/StoryboardDescriptionEditSheet'
import {
  createDefaultStoryboardGenerateSettings,
  StoryboardGenerateSettingsSheet,
  type StoryboardGenerateSettings,
} from '@/components/StoryboardGenerateSettingsSheet/StoryboardGenerateSettingsSheet'
import { StoryboardMentionPickerSheet } from '@/components/StoryboardMentionPickerSheet/StoryboardMentionPickerSheet'
import {
  handleStoryboardReferenceAddAction,
  StoryboardReferenceAddActionSheet,
} from '@/components/StoryboardReferenceAddActionSheet/StoryboardReferenceAddActionSheet'
import { StoryboardHistoryRecordPickerSheet } from '@/components/StoryboardHistoryRecordPickerSheet/StoryboardHistoryRecordPickerSheet'
import { StoryboardTitleEditPopup } from '@/components/StoryboardTitleEditPopup/StoryboardTitleEditPopup'
import { formatStoryboardIndex } from '@/constants/createStoryStoryboard'
import {
  getArtStyleById,
  type ArtStyleOption,
} from '@/constants/createStory'
import {
  decodeStoryboardEditorTitle,
  formatStoryboardGenerateTag,
  getStoryboardGenerateRequiredPoints,
  STORYBOARD_EDITOR_PAGE,
  type StoryboardEditorTabKey,
  type StoryboardReferenceAddActionKey,
} from '@/constants/storyboardEditor'

function OutlineActionButton({
  label,
  icon,
  onClick,
}: {
  label: string
  icon: string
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
      <Image
        className='block shrink-0'
        style={{ width: `${headerActionIconSize}px`, height: `${headerActionIconSize}px` }}
        src={icon}
        mode='aspectFit'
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
  const [description, setDescription] = useState('')
  const [descriptionEditVisible, setDescriptionEditVisible] = useState(false)
  const [generateSettingsVisible, setGenerateSettingsVisible] = useState(false)
  const [mentionPickerVisible, setMentionPickerVisible] = useState(false)
  const [referenceAddSheetVisible, setReferenceAddSheetVisible] = useState(false)
  const [historyRecordPickerVisible, setHistoryRecordPickerVisible] = useState(false)
  const [artStylePopupVisible, setArtStylePopupVisible] = useState(false)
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

  const openGenerateSettings = () => {
    setDescriptionEditVisible(false)
    setMentionPickerVisible(false)
    setGenerateSettings((prev) => ({ ...prev, description }))
    setGenerateSettingsVisible(true)
  }

  const openMentionPicker = () => {
    setDescriptionEditVisible(false)
    setGenerateSettingsVisible(false)
    setMentionPickerVisible(true)
  }

  const openReferenceAddSheet = () => {
    setReferenceAddSheetVisible(true)
  }

  const openArtStylePicker = () => {
    setArtStylePopupVisible(true)
  }

  const handleArtStyleSelect = (style: ArtStyleOption) => {
    setGenerateSettings((prev) => ({ ...prev, artStyleId: style.id }))
  }

  const handleGenerate = () => {
    tryRequirePoints(getStoryboardGenerateRequiredPoints(generateSettings.imageCount), () => {
      void Taro.showToast({ title: '生成', icon: 'none' })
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
    setDescription(nextDescription)
    setGenerateSettings((prev) => ({ ...prev, description: nextDescription }))
  }

  const handleGenerateSettingsChange = (next: StoryboardGenerateSettings) => {
    setGenerateSettings(next)
    setDescription(next.description)
  }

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
    previewEmptyIconWidth,
    previewEmptyIconHeight,
    previewEmptyIconToTitleGap,
    previewEmptyTitleToTipGap,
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
    descriptionPlaceholder,
    icons,
  } = STORYBOARD_EDITOR_PAGE

  const scrollMaxHeight = `calc(100vh - ${scrollAreaTopOffset}px - ${footerAreaHeight}px)`

  const handleHistory = () => {
    void Taro.showToast({ title: '历史生成记录', icon: 'none' })
  }

  const handleAddFrame = (afterIndex: number) => {
    void Taro.showToast({ title: `在第${afterIndex + 1}帧后添加`, icon: 'none' })
  }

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
            <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>画面预览</Text>
            <OutlineActionButton
              label='历史生成记录'
              icon={icons.history}
              onClick={handleHistory}
            />
          </View>

          <View
            className='box-border flex w-full flex-col items-center justify-center'
            style={{
              marginTop: `${previewTitleToPanelGap}px`,
              width: `${contentWidth}px`,
              height: `${panelHeight}px`,
              borderRadius: `${panelRadius}px`,
              backgroundColor: panelBackground,
            }}
          >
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
              暂无预览画面
            </Text>
            <Text
              className='text-center text-[11px] font-normal leading-normal text-[#8d8c91]'
              style={{ marginTop: `${previewEmptyTitleToTipGap}px` }}
            >
              点击下方&quot;生成&quot;开始创作
            </Text>
          </View>

          <Text
            className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'
            style={{ marginTop: `${descriptionSectionTopGap}px` }}
          >
            画面描述
          </Text>

          <View
            className='relative box-border w-full overflow-hidden'
            style={{
              marginTop: `${descriptionTitleToPanelGap}px`,
              width: `${contentWidth}px`,
              height: `${panelHeight}px`,
              borderRadius: `${panelRadius}px`,
              backgroundColor: panelBackground,
            }}
            onClick={() => setDescriptionEditVisible(true)}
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
                color: description.trim() ? '#f7f7f7' : descriptionPlaceholderColor,
              }}
            >
              {description.trim() || descriptionPlaceholder}
            </Text>

            <View
              className='absolute box-border'
              style={{
                left: `${descriptionPanelPaddingX}px`,
                right: `${descriptionPanelPaddingX}px`,
                bottom: `${descriptionPanelPaddingY}px`,
                height: `${descriptionControlsHeight}px`,
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <StoryboardDescriptionControls
                tagText={tagText}
                styleLabel={selectedArtStyle.label}
                onTagClick={openGenerateSettings}
                onStyleClick={openArtStylePicker}
                onMentionClick={openMentionPicker}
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
        value={description}
        tagText={tagText}
        styleLabel={selectedArtStyle.label}
        onClose={() => setDescriptionEditVisible(false)}
        onChange={setDescription}
        onTagClick={openGenerateSettings}
        onStyleClick={openArtStylePicker}
        onMentionClick={openMentionPicker}
        onAddClick={openReferenceAddSheet}
        onGenerate={handleGenerate}
      />

      <StoryboardGenerateSettingsSheet
        visible={generateSettingsVisible}
        settings={{ ...generateSettings, description }}
        onClose={() => setGenerateSettingsVisible(false)}
        onChange={handleGenerateSettingsChange}
        onOpenArtStylePicker={openArtStylePicker}
        onMentionClick={openMentionPicker}
        onAddClick={openReferenceAddSheet}
        onGenerate={handleGenerate}
      />

      <StoryboardMentionPickerSheet
        visible={mentionPickerVisible}
        value={description}
        tagText={tagText}
        styleLabel={selectedArtStyle.label}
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
    </SecondaryPageLayout>
  )
}
