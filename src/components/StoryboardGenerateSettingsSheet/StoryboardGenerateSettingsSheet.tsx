import { Image, ScrollView, Slider, Text, View } from '@tarojs/components'
import { useEffect, useState } from 'react'

import { SelectArtStylePopup } from '@/components/SelectArtStylePopup/SelectArtStylePopup'
import { StoryboardDescriptionEditPanel } from '@/components/StoryboardDescriptionEditPanel/StoryboardDescriptionEditPanel'
import {
  CREATE_STORY_PAGE,
  DEFAULT_ART_STYLE,
  getArtStyleById,
  type ArtStyleOption,
} from '@/constants/createStory'
import {
  STORYBOARD_ASPECT_RATIO_OPTIONS,
  formatStoryboardGenerateTag,
  STORYBOARD_EDITOR_PAGE,
  STORYBOARD_RESOLUTION_OPTIONS,
  type StoryboardAspectRatioKey,
  type StoryboardResolutionKey,
} from '@/constants/storyboardEditor'

export type StoryboardGenerateSettings = {
  description: string
  aspectRatio: StoryboardAspectRatioKey
  resolution: StoryboardResolutionKey
  imageCount: number
  artStyleId: string
}

type StoryboardGenerateSettingsSheetProps = {
  visible: boolean
  settings: StoryboardGenerateSettings
  onClose: () => void
  onChange: (settings: StoryboardGenerateSettings) => void
  onMentionClick?: () => void
  onAddClick?: () => void
}

export function StoryboardGenerateSettingsSheet({
  visible,
  settings,
  onClose,
  onChange,
  onMentionClick,
  onAddClick,
}: StoryboardGenerateSettingsSheetProps) {
  const [draft, setDraft] = useState(settings)
  const [artStylePopupVisible, setArtStylePopupVisible] = useState(false)
  const sheet = STORYBOARD_EDITOR_PAGE.generateSettingsSheet
  const panelConfig = STORYBOARD_EDITOR_PAGE.descriptionEditSheet
  const selectedArtStyle = getArtStyleById(draft.artStyleId)
  const scrollAreaHeight =
    sheet.height -
    sheet.paddingTop -
    sheet.paddingBottom -
    sheet.titleHeight -
    sheet.titleToPanelGap -
    panelConfig.panelHeight -
    sheet.panelToScrollGap

  useEffect(() => {
    if (visible) {
      setDraft(settings)
    }
  }, [visible, settings])

  if (!visible) {
    return null
  }

  const currentTagText = formatStoryboardGenerateTag(
    draft.aspectRatio,
    draft.resolution,
    draft.imageCount,
  )

  const handleClose = () => {
    onChange(draft)
    onClose()
  }

  const handleArtStyleSelect = (style: ArtStyleOption) => {
    setDraft((prev) => ({ ...prev, artStyleId: style.id }))
    setArtStylePopupVisible(false)
  }

  return (
    <View className='fixed inset-0 z-[9998] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={handleClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        catchMove
      >
        <View
          className='box-border flex w-full flex-col overflow-hidden'
          style={{
            height: `${sheet.height}px`,
            paddingTop: `${sheet.paddingTop}px`,
            paddingLeft: `${sheet.paddingX}px`,
            paddingRight: `${sheet.paddingX}px`,
            paddingBottom: `${sheet.paddingBottom}px`,
            borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
            borderTopRightRadius: `${sheet.borderRadiusTop}px`,
            backgroundColor: sheet.background,
          }}
        >
          <Text className='w-full shrink-0 self-stretch text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
            {sheet.title}
          </Text>

          <View
            className='box-border w-full shrink-0'
            style={{ marginTop: `${sheet.titleToPanelGap}px` }}
          >
            <StoryboardDescriptionEditPanel
              value={draft.description}
              tagText={currentTagText}
              onChange={(description) => setDraft((prev) => ({ ...prev, description }))}
              onMentionClick={onMentionClick}
              onAddClick={onAddClick}
            />
          </View>

          <ScrollView
            scrollY
            enhanced
            showScrollbar={false}
            className='box-border w-full shrink-0'
            style={{
              marginTop: `${sheet.panelToScrollGap}px`,
              height: `${scrollAreaHeight}px`,
            }}
          >
            <View className='box-border w-full' style={{ paddingBottom: '16px' }}>
              <Text className='block self-stretch text-[15px] font-medium leading-normal text-[#ffffff]'>
                清晰度
              </Text>
              <View
                className='box-border flex w-full flex-row items-center'
                style={{
                  marginTop: `${sheet.labelToControlGap}px`,
                  width: `${sheet.clarityTabBarWidth}px`,
                  maxWidth: '100%',
                  height: `${sheet.clarityTabBarHeight}px`,
                  padding: `${sheet.clarityTabBarPadding}px`,
                  borderRadius: `${sheet.clarityTabBarRadius}px`,
                  backgroundColor: sheet.clarityTabBarBackground,
                }}
              >
                {STORYBOARD_RESOLUTION_OPTIONS.map((option) => {
                  const isActive = draft.resolution === option.key

                  return (
                    <View
                      key={option.key}
                      className='box-border flex min-h-0 min-w-0 flex-1 items-center justify-center'
                      style={{
                        height: '100%',
                        borderRadius: `${sheet.clarityTabItemRadius}px`,
                        backgroundColor: isActive ? sheet.clarityTabActiveBackground : 'transparent',
                      }}
                      onClick={() => setDraft((prev) => ({ ...prev, resolution: option.key }))}
                    >
                      <Text
                        className='text-center text-[13px] leading-normal'
                        style={{
                          color: isActive
                            ? sheet.clarityTabActiveTextColor
                            : sheet.clarityTabInactiveTextColor,
                          fontWeight: isActive ? 500 : 400,
                        }}
                      >
                        {option.label}
                      </Text>
                    </View>
                  )
                })}
              </View>

              <Text
                className='block self-stretch text-[15px] font-medium leading-normal text-[#ffffff]'
                style={{ marginTop: `${sheet.sectionGap}px` }}
              >
                图片比例
              </Text>
              <ScrollView
                scrollX
                enhanced
                showScrollbar={false}
                className='box-border w-full'
                style={{ marginTop: `${sheet.labelToControlGap}px` }}
              >
                <View className='box-border flex flex-row items-center'>
                  {STORYBOARD_ASPECT_RATIO_OPTIONS.map((option, index) => {
                    const isActive = draft.aspectRatio === option.key

                    return (
                      <View
                        key={option.key}
                        className='box-border flex shrink-0 flex-col items-center justify-center'
                        style={{
                          width: `${sheet.aspectRatioItemSize}px`,
                          height: `${sheet.aspectRatioItemSize}px`,
                          marginLeft: index > 0 ? `${sheet.aspectRatioItemGap}px` : undefined,
                          padding: '11px 16px',
                          borderRadius: `${sheet.aspectRatioItemRadius}px`,
                          border: isActive
                            ? `1.5px solid ${sheet.aspectRatioItemBorderColor}`
                            : '1.5px solid transparent',
                          backgroundColor: sheet.aspectRatioItemBackground,
                          boxSizing: 'border-box',
                        }}
                        onClick={() => setDraft((prev) => ({ ...prev, aspectRatio: option.key }))}
                      >
                        <Image
                          className='block shrink-0'
                          style={{
                            width: `${sheet.aspectRatioIconSize}px`,
                            height: `${sheet.aspectRatioIconSize}px`,
                          }}
                          src={option.icon}
                          mode='aspectFit'
                        />
                        <Text
                          className='mt-[4px] text-center text-[11px] font-normal leading-normal'
                          style={{ color: sheet.aspectRatioLabelColor }}
                        >
                          {option.label}
                        </Text>
                      </View>
                    )
                  })}
                </View>
              </ScrollView>

              <View
                className='box-border flex w-full flex-row items-center justify-between'
                style={{ marginTop: `${sheet.sectionGap}px` }}
              >
                <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>生成张数</Text>
                <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
                  {draft.imageCount}
                </Text>
              </View>
              <View
                className='box-border w-full'
                style={{ marginTop: `${sheet.labelToControlGap}px`, width: `${sheet.sliderTrackWidth}px` }}
              >
                <Slider
                  min={sheet.imageCountMin}
                  max={sheet.imageCountMax}
                  step={1}
                  value={draft.imageCount}
                  activeColor={sheet.sliderThumbColor}
                  backgroundColor={sheet.sliderTrackBackground}
                  blockColor={sheet.sliderThumbColor}
                  blockSize={sheet.sliderThumbSize}
                  onChanging={(event) =>
                    setDraft((prev) => ({ ...prev, imageCount: event.detail.value }))
                  }
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, imageCount: event.detail.value }))
                  }
                />
                <View className='box-border flex w-full flex-row items-center justify-between'>
                  <Text
                    className='text-center text-[11px] font-normal leading-normal'
                    style={{ color: sheet.sliderLabelColor }}
                  >
                    {sheet.imageCountMin}
                  </Text>
                  <Text
                    className='text-center text-[11px] font-normal leading-normal'
                    style={{ color: sheet.sliderLabelColor }}
                  >
                    {sheet.imageCountMax}
                  </Text>
                </View>
              </View>

              <Text
                className='block self-stretch text-[15px] font-medium leading-normal text-[#ffffff]'
                style={{ marginTop: `${sheet.sectionGap}px` }}
              >
                美术风格
              </Text>
              <View
                className='box-border flex flex-row items-center gap-[12px]'
                style={{
                  marginTop: `${sheet.labelToControlGap}px`,
                  width: `${CREATE_STORY_PAGE.contentWidth}px`,
                  maxWidth: '100%',
                  padding: '12px 16px',
                  borderRadius: `${CREATE_STORY_PAGE.fieldRadius}px`,
                  backgroundColor: CREATE_STORY_PAGE.fieldBackground,
                }}
                onClick={() => setArtStylePopupVisible(true)}
              >
                <Image
                  className='block shrink-0'
                  style={{
                    width: `${CREATE_STORY_PAGE.artStyleCoverSize}px`,
                    height: `${CREATE_STORY_PAGE.artStyleCoverSize}px`,
                  }}
                  src={selectedArtStyle.cover}
                  mode='aspectFill'
                />
                <Text className='min-w-0 flex-1 text-[13px] font-medium leading-normal text-[#f7f7f7]'>
                  {selectedArtStyle.label}
                </Text>
                <Image
                  className='block shrink-0'
                  style={{
                    width: `${CREATE_STORY_PAGE.arrowIconSize}px`,
                    height: `${CREATE_STORY_PAGE.arrowIconSize}px`,
                  }}
                  src={CREATE_STORY_PAGE.icons.chevronRight}
                  mode='aspectFit'
                />
              </View>
            </View>
          </ScrollView>
        </View>
      </View>

      <SelectArtStylePopup
        visible={artStylePopupVisible}
        selectedId={draft.artStyleId}
        locked={false}
        onClose={() => setArtStylePopupVisible(false)}
        onSelect={handleArtStyleSelect}
      />
    </View>
  )
}

export function createDefaultStoryboardGenerateSettings(): StoryboardGenerateSettings {
  return {
    description: '',
    aspectRatio: '9:16',
    resolution: '2k',
    imageCount: 1,
    artStyleId: DEFAULT_ART_STYLE.id,
  }
}
