import { Text, View } from '@tarojs/components'
import { useEffect, useState } from 'react'

import { StoryboardDescriptionEditPanel } from '@/components/StoryboardDescriptionEditPanel/StoryboardDescriptionEditPanel'
import { STORYBOARD_EDITOR_PAGE, type StoryboardEditorTabKey } from '@/constants/storyboardEditor'

type StoryboardDescriptionEditSheetProps = {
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
  onMentionClick?: () => void
  onAddClick?: () => void
  onVideoModelClick?: () => void
  onGenerate?: (description: string) => void
}

export function StoryboardDescriptionEditSheet({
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
  onMentionClick,
  onAddClick,
  onVideoModelClick,
  onGenerate,
}: StoryboardDescriptionEditSheetProps) {
  const [draft, setDraft] = useState(value)
  const sheet = STORYBOARD_EDITOR_PAGE.descriptionEditSheet
  const sheetTitle =
    mode === 'storyboardVideo' ? sheet.videoTitle : sheet.imageTitle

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

  return (
    <View className='fixed inset-0 z-[10000] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={handleClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        catchMove
      >
        <View
          className='box-border w-full'
          style={{
            paddingTop: `${sheet.paddingTop}px`,
            paddingLeft: `${sheet.paddingX}px`,
            paddingRight: `${sheet.paddingX}px`,
            paddingBottom: `${sheet.paddingBottom}px`,
            borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
            borderTopRightRadius: `${sheet.borderRadiusTop}px`,
            backgroundColor: sheet.background,
          }}
        >
          <Text className='w-full self-stretch text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
            {sheetTitle}
          </Text>

          <View style={{ marginTop: `${sheet.titleToPanelGap}px` }}>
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
              onMentionClick={onMentionClick}
              onAddClick={onAddClick}
              onVideoModelClick={onVideoModelClick}
              onGenerate={handleGenerate}
            />
          </View>
        </View>
      </View>
    </View>
  )
}
