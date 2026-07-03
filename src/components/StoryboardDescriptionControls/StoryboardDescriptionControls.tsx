import { Image, Text, View } from '@tarojs/components'

import { StarPointsLabel } from '@/components/StarPointsLabel/StarPointsLabel'
import { StoryboardEditorSpinIcon } from '@/components/StoryboardEditorSpinIcon/StoryboardEditorSpinIcon'
import { STORYBOARD_EDITOR_PAGE, type StoryboardEditorTabKey } from '@/constants/storyboardEditor'

type StoryboardDescriptionControlsProps = {
  mode: StoryboardEditorTabKey
  tagText: string
  styleLabel?: string
  isGenerating?: boolean
  onTagClick?: () => void
  onStyleClick?: () => void
  onMentionClick?: () => void
  onVideoModelClick?: () => void
  onGenerate?: () => void
}

function TagDivider() {
  const { tagGap, tagDividerWidth, tagDividerHeight, tagDividerColor } = STORYBOARD_EDITOR_PAGE

  return (
    <View
      className='shrink-0'
      style={{
        width: `${tagDividerWidth}px`,
        height: `${tagDividerHeight}px`,
        marginRight: `${tagGap}px`,
        backgroundColor: tagDividerColor,
      }}
    />
  )
}

export function StoryboardDescriptionControls({
  mode,
  tagText,
  styleLabel,
  isGenerating = false,
  onTagClick,
  onStyleClick,
  onMentionClick,
  onVideoModelClick,
  onGenerate,
}: StoryboardDescriptionControlsProps) {
  const {
    tagPaddingY,
    tagPaddingX,
    tagGap,
    tagRadius,
    tagBackground,
    mentionIconSize,
    tagToMentionGap,
    generateCostPerImage,
    generateCostStarSize,
    generateCostGap,
    generateButtonPaddingY,
    generateButtonPaddingX,
    generateButtonRadius,
    generateButtonBackground,
    generateButtonToCostGap,
    controlsDisabledOpacity,
    storyboardVideo,
    icons,
  } = STORYBOARD_EDITOR_PAGE

  const tagParts = tagText.split('|').map((part) => part.trim())
  const isVideoMode = mode === 'storyboardVideo'
  const costLabel = isVideoMode
    ? `${storyboardVideo.generateCostPerVideo}/张`
    : `${generateCostPerImage}/张`
  const generateLabel = isGenerating ? '生成中' : '生成'

  const handleGenerate = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    if (isGenerating) {
      return
    }
    onGenerate?.()
  }

  const handleTagPartClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    if (isGenerating) {
      return
    }
    onTagClick?.()
  }

  const handleStyleClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    if (isGenerating) {
      return
    }
    onStyleClick?.()
  }

  const handleVideoModelClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    if (isGenerating) {
      return
    }
    onVideoModelClick?.()
  }

  return (
    <View
      className='box-border flex w-full flex-row items-center'
      style={{ opacity: isGenerating ? controlsDisabledOpacity : 1 }}
    >
      <View className='box-border flex min-w-0 shrink flex-row items-center'>
        {isVideoMode ? (
          <View
            className='box-border inline-flex flex-row items-center'
            style={{
              height: `${storyboardVideo.videoModelPillHeight}px`,
              padding: `${storyboardVideo.videoModelPillPaddingY}px ${storyboardVideo.videoModelPillPaddingX}px`,
              gap: `${storyboardVideo.videoModelPillGap}px`,
              borderRadius: `${storyboardVideo.videoModelPillRadius}px`,
              backgroundColor: storyboardVideo.videoModelPillBackground,
            }}
            onClick={handleVideoModelClick}
          >
            <Text className='text-[11px] font-medium leading-normal text-[#f7f7f7]'>
              {storyboardVideo.videoModelLabel}
            </Text>
            <Image
              className='block shrink-0'
              style={{
                width: `${storyboardVideo.videoModelSettingsIconSize}px`,
                height: `${storyboardVideo.videoModelSettingsIconSize}px`,
              }}
              src={storyboardVideo.videoModelSettingsIcon}
              mode='aspectFit'
            />
          </View>
        ) : (
          <View
            className='box-border inline-flex max-w-full flex-row items-center'
            style={{
              padding: `${tagPaddingY}px ${tagPaddingX}px`,
              gap: `${tagGap}px`,
              borderRadius: `${tagRadius}px`,
              backgroundColor: tagBackground,
            }}
          >
            {tagParts.map((item, index) => (
              <View
                key={`${item}-${index}`}
                className='box-border flex shrink-0 flex-row items-center'
                onClick={handleTagPartClick}
              >
                {index > 0 ? <TagDivider /> : null}
                <Text className='text-[11px] font-medium leading-normal text-[#f7f7f7]'>{item}</Text>
              </View>
            ))}
            {styleLabel ? (
              <View className='box-border flex shrink-0 flex-row items-center' onClick={handleStyleClick}>
                <TagDivider />
                <Text className='text-[11px] font-medium leading-normal text-[#f7f7f7]'>{styleLabel}</Text>
              </View>
            ) : null}
          </View>
        )}

        <Image
          className='block shrink-0'
          style={{
            width: `${mentionIconSize}px`,
            height: `${mentionIconSize}px`,
            marginLeft: `${tagToMentionGap}px`,
          }}
          src={icons.mention}
          mode='aspectFit'
          onClick={(event) => {
            event.stopPropagation()
            if (isGenerating) {
              return
            }
            onMentionClick?.()
          }}
        />
      </View>

      <View className='min-w-0 flex-1' />

      <View className='box-border flex shrink-0 flex-row items-center'>
        <StarPointsLabel
          label={costLabel}
          starIcon={icons.star}
          starSize={generateCostStarSize}
          gap={generateCostGap}
          textClassName='text-[11px] font-medium leading-none text-[#f7f7f7]'
        />

        <View
          className='box-border inline-flex shrink-0 items-center justify-center'
          style={{
            marginLeft: `${generateButtonToCostGap}px`,
            padding: `${generateButtonPaddingY}px ${generateButtonPaddingX}px`,
            borderRadius: `${generateButtonRadius}px`,
            backgroundColor: generateButtonBackground,
            opacity: isGenerating ? controlsDisabledOpacity : 1,
          }}
          onClick={handleGenerate}
        >
          <Text className='text-[13px] font-medium leading-normal text-[#ffffff]'>{generateLabel}</Text>
        </View>
      </View>
    </View>
  )
}
