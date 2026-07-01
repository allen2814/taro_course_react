import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'

type StoryboardDescriptionControlsProps = {
  tagText: string
  styleLabel?: string
  descriptionValue?: string
  onTagClick?: () => void
  onStyleClick?: () => void
  onMentionClick?: () => void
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
  tagText,
  styleLabel,
  descriptionValue = '',
  onTagClick,
  onStyleClick,
  onMentionClick,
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
    icons,
  } = STORYBOARD_EDITOR_PAGE

  const tagParts = tagText.split('|').map((part) => part.trim())
  const showGenerateButton = descriptionValue.trim().length > 0

  const handleGenerate = () => {
    if (onGenerate) {
      onGenerate()
      return
    }

    void Taro.showToast({ title: '生成', icon: 'none' })
  }

  const handleTagPartClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    onTagClick?.()
  }

  const handleStyleClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    onStyleClick?.()
  }

  return (
    <View className='box-border flex w-full flex-row items-center'>
      <View className='box-border flex min-w-0 shrink flex-row items-center'>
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
            onMentionClick?.()
          }}
        />
      </View>

      <View className='min-w-0 flex-1' />

      <View className='box-border flex shrink-0 flex-row items-center'>
        <View
          className='box-border flex shrink-0 flex-row items-center'
          style={{ gap: `${generateCostGap}px` }}
          onClick={(event) => {
            event.stopPropagation()
            handleGenerate()
          }}
        >
          <Image
            className='block shrink-0'
            style={{
              width: `${generateCostStarSize}px`,
              height: `${generateCostStarSize}px`,
            }}
            src={icons.star}
            mode='aspectFit'
          />
          <Text className='text-[11px] font-medium leading-normal text-[#f7f7f7]'>
            {generateCostPerImage}/张
          </Text>
        </View>

        {showGenerateButton ? (
          <View
            className='box-border flex shrink-0 items-center justify-center'
            style={{
              marginLeft: `${generateButtonToCostGap}px`,
              padding: `${generateButtonPaddingY}px ${generateButtonPaddingX}px`,
              borderRadius: `${generateButtonRadius}px`,
              backgroundColor: generateButtonBackground,
            }}
            onClick={(event) => {
              event.stopPropagation()
              handleGenerate()
            }}
          >
            <Text className='text-[13px] font-medium leading-normal text-[#ffffff]'>生成</Text>
          </View>
        ) : null}
      </View>
    </View>
  )
}
