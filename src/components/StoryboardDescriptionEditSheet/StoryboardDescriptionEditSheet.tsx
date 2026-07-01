import { Text, View } from '@tarojs/components'
import { useEffect, useState } from 'react'

import { StoryboardDescriptionEditPanel } from '@/components/StoryboardDescriptionEditPanel/StoryboardDescriptionEditPanel'
import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'

type StoryboardDescriptionEditSheetProps = {
  visible: boolean
  value: string
  tagText: string
  styleLabel?: string
  onClose: () => void
  onChange: (value: string) => void
  onTagClick?: () => void
  onStyleClick?: () => void
  onMentionClick?: () => void
  onAddClick?: () => void
  onGenerate?: () => void
}

export function StoryboardDescriptionEditSheet({
  visible,
  value,
  tagText,
  styleLabel,
  onClose,
  onChange,
  onTagClick,
  onStyleClick,
  onMentionClick,
  onAddClick,
  onGenerate,
}: StoryboardDescriptionEditSheetProps) {
  const [draft, setDraft] = useState(value)
  const sheet = STORYBOARD_EDITOR_PAGE.descriptionEditSheet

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
            {sheet.title}
          </Text>

          <View style={{ marginTop: `${sheet.titleToPanelGap}px` }}>
            <StoryboardDescriptionEditPanel
              value={draft}
              tagText={tagText}
              styleLabel={styleLabel}
              autoFocus
              onChange={setDraft}
              onTagClick={onTagClick}
              onStyleClick={onStyleClick}
              onMentionClick={onMentionClick}
              onAddClick={onAddClick}
              onGenerate={onGenerate}
            />
          </View>
        </View>
      </View>
    </View>
  )
}
