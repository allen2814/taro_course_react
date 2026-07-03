import { Image, ScrollView, Text, View } from '@tarojs/components'
import { useEffect, useState } from 'react'

import { StoryboardDescriptionEditPanel } from '@/components/StoryboardDescriptionEditPanel/StoryboardDescriptionEditPanel'
import type { AssetParseListItem } from '@/constants/createStoryAssets'
import {
  getStoryboardMentionItems,
  STORYBOARD_EDITOR_PAGE,
  type StoryboardEditorTabKey,
} from '@/constants/storyboardEditor'

type StoryboardMentionPickerSheetProps = {
  visible: boolean
  value: string
  tagText: string
  styleLabel?: string
  mode?: StoryboardEditorTabKey
  isGenerating?: boolean
  onClose: () => void
  onChange: (value: string) => void
  onTagClick?: () => void
  onStyleClick?: () => void
  onAddClick?: () => void
  onGenerate?: (description: string) => void
  onSelectMention?: (item: AssetParseListItem) => void
}

export function StoryboardMentionPickerSheet({
  visible,
  value,
  tagText,
  styleLabel,
  mode = 'referenceImage',
  isGenerating = false,
  onClose,
  onChange,
  onTagClick,
  onStyleClick,
  onAddClick,
  onGenerate,
  onSelectMention,
}: StoryboardMentionPickerSheetProps) {
  const [draft, setDraft] = useState(value)
  const sheet = STORYBOARD_EDITOR_PAGE.mentionPickerSheet
  const mentionItems = getStoryboardMentionItems()

  useEffect(() => {
    if (visible) {
      setDraft(value)
    }
  }, [visible, value])

  if (!visible) {
    return null
  }

  const handleClose = () => {
    onChange(draft)
    onClose()
  }

  const handleGenerate = (description: string) => {
    onChange(description)
    onGenerate?.(description)
  }

  const handleSelectMention = (item: AssetParseListItem) => {
    if (onSelectMention) {
      onSelectMention(item)
      return
    }

    const mentionText = `@${item.name}`
    setDraft((prev) => (prev.trim() ? `${prev} ${mentionText}` : mentionText))
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border'>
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

          <View className='box-border w-full shrink-0' style={{ marginTop: `${sheet.titleToPanelGap}px` }}>
            <StoryboardDescriptionEditPanel
              value={draft}
              tagText={tagText}
              styleLabel={styleLabel}
              mode={mode}
              isGenerating={isGenerating}
              autoFocus
              onChange={setDraft}
              onTagClick={onTagClick}
              onStyleClick={onStyleClick}
              onAddClick={onAddClick}
              onGenerate={handleGenerate}
            />
          </View>

          <Text
            className='block shrink-0 self-stretch text-[15px] font-medium leading-normal text-[#ffffff]'
            style={{ marginTop: `${sheet.panelToMentionTitleGap}px` }}
          >
            {sheet.mentionTitle}
          </Text>

          <ScrollView
            scrollX
            enhanced
            showScrollbar={false}
            className='box-border min-h-0 w-full flex-1'
            style={{ marginTop: `${sheet.mentionTitleToListGap}px` }}
          >
            <View className='box-border flex flex-row items-start'>
              {mentionItems.map((item, index) => (
                <View
                  key={item.id}
                  className='box-border flex shrink-0 flex-col items-center'
                  style={{
                    width: `${sheet.mentionItemSize}px`,
                    marginLeft: index > 0 ? `${sheet.mentionItemGap}px` : undefined,
                  }}
                  onClick={() => handleSelectMention(item)}
                >
                  <Image
                    className='block'
                    style={{
                      width: `${sheet.mentionItemSize}px`,
                      height: `${sheet.mentionItemSize}px`,
                    }}
                    src={sheet.mentionItemCover}
                    mode='aspectFill'
                  />
                  <Text
                    className='w-full self-stretch text-center text-[13px] font-normal leading-normal text-[#8d8c91]'
                    style={{ marginTop: `${sheet.mentionCoverToNameGap}px` }}
                  >
                    {item.name}
                  </Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  )
}
