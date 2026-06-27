import { Text, View } from '@tarojs/components'

import {
  STORYBOARD_ITEM_ACTION_SHEET,
  type StoryboardItemActionKey,
} from '@/constants/createStoryStoryboard'

type StoryboardItemActionSheetProps = {
  visible: boolean
  onClose: () => void
  onSelect: (action: StoryboardItemActionKey) => void
}

export function StoryboardItemActionSheet({
  visible,
  onClose,
  onSelect,
}: StoryboardItemActionSheetProps) {
  const sheet = STORYBOARD_ITEM_ACTION_SHEET

  if (!visible) {
    return null
  }

  const handleSelect = (action: StoryboardItemActionKey) => {
    onSelect(action)
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[9999] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        catchMove
      >
        <View
          className='box-border flex w-full flex-col overflow-hidden'
          style={{
            width: `${sheet.width}px`,
            maxWidth: '100%',
            height: `${sheet.actionAreaHeight}px`,
            borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
            borderTopRightRadius: `${sheet.borderRadiusTop}px`,
            backgroundColor: sheet.background,
          }}
        >
          {sheet.options.map((option, index) => (
            <View key={option.key} className='box-border flex min-h-0 flex-1 flex-col'>
              {index > 0 ? (
                <View
                  className='w-full shrink-0'
                  style={{ height: '1px', backgroundColor: sheet.dividerColor }}
                />
              ) : null}
              <View
                className='box-border flex min-h-0 flex-1 items-center justify-center'
                onClick={() => handleSelect(option.key)}
              >
                <Text
                  className='text-center text-[15px] font-normal leading-normal'
                  style={{
                    color:
                      'danger' in option && option.danger
                        ? sheet.deleteTextColor
                        : sheet.actionTextColor,
                  }}
                >
                  {option.label}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View
          style={{
            width: `${sheet.width}px`,
            maxWidth: '100%',
            height: `${sheet.actionToCancelGap}px`,
            backgroundColor: sheet.gapColor,
          }}
        />

        <View
          className='box-border flex w-full items-center justify-center'
          style={{
            width: `${sheet.width}px`,
            maxWidth: '100%',
            height: `${sheet.cancelAreaHeight}px`,
            backgroundColor: sheet.background,
          }}
          onClick={onClose}
        >
          <Text className='text-center text-[15px] font-normal leading-normal text-[#f7f7f7]'>
            取消
          </Text>
        </View>
      </View>
    </View>
  )
}
