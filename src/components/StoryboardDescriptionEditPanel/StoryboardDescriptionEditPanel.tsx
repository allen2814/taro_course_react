import { Image, Textarea, View } from '@tarojs/components'

import { StoryboardDescriptionControls } from '@/components/StoryboardDescriptionControls/StoryboardDescriptionControls'
import { STORYBOARD_EDITOR_PAGE, type StoryboardEditorTabKey } from '@/constants/storyboardEditor'

type StoryboardDescriptionEditPanelProps = {
  value: string
  tagText: string
  styleLabel?: string
  mode?: StoryboardEditorTabKey
  isGenerating?: boolean
  autoFocus?: boolean
  onChange: (value: string) => void
  onTagClick?: () => void
  onStyleClick?: () => void
  onMentionClick?: () => void
  onAddClick?: () => void
  onVideoModelClick?: () => void
  onGenerate?: (description: string) => void
}

export function StoryboardDescriptionEditPanel({
  value,
  tagText,
  styleLabel,
  mode = 'referenceImage',
  isGenerating = false,
  autoFocus = false,
  onChange,
  onTagClick,
  onStyleClick,
  onMentionClick,
  onAddClick,
  onVideoModelClick,
  onGenerate,
}: StoryboardDescriptionEditPanelProps) {
  const sheet = STORYBOARD_EDITOR_PAGE.descriptionEditSheet

  const handleAddReference = () => {
    onAddClick?.()
  }

  return (
    <View
      className='relative box-border w-full overflow-hidden'
      style={{
        height: `${sheet.panelHeight}px`,
        padding: `${sheet.panelPaddingY}px ${sheet.panelPaddingX}px`,
        borderRadius: `${sheet.panelRadius}px`,
        backgroundColor: sheet.panelBackground,
      }}
    >
      <View
        className='box-border flex shrink-0 items-center justify-center'
        style={{
          width: `${sheet.addButtonSize}px`,
          height: `${sheet.addButtonSize}px`,
          borderRadius: `${sheet.addButtonRadius}px`,
          backgroundColor: sheet.addButtonBackground,
          padding: `${sheet.addButtonPadding}px`,
        }}
        onClick={handleAddReference}
      >
        <Image
          className='block'
          style={{ width: `${sheet.addIconSize}px`, height: `${sheet.addIconSize}px` }}
          src={sheet.addIcon}
          mode='aspectFit'
        />
      </View>

      <Textarea
        className='box-border w-full bg-transparent text-[13px] font-normal leading-normal text-[#f7f7f7]'
        style={{
          marginTop: `${sheet.addToTextareaGap}px`,
          height: `${sheet.textareaHeight}px`,
          width: '100%',
        }}
        placeholder={STORYBOARD_EDITOR_PAGE.descriptionPlaceholder}
        placeholderClass='text-[13px] font-normal leading-normal text-[#a5a5a5]'
        value={value}
        maxlength={500}
        focus={autoFocus}
        onInput={(event) => onChange(event.detail.value)}
      />

      <View
        className='absolute box-border'
        style={{
          left: `${sheet.panelPaddingX}px`,
          right: `${sheet.panelPaddingX}px`,
          bottom: `${sheet.panelPaddingY}px`,
          height: `${STORYBOARD_EDITOR_PAGE.descriptionControlsHeight}px`,
        }}
      >
        <StoryboardDescriptionControls
          mode={mode}
          tagText={tagText}
          styleLabel={styleLabel}
          isGenerating={isGenerating}
          onTagClick={onTagClick}
          onStyleClick={onStyleClick}
          onMentionClick={onMentionClick}
          onVideoModelClick={onVideoModelClick}
          onGenerate={() => onGenerate?.(value)}
        />
      </View>
    </View>
  )
}
