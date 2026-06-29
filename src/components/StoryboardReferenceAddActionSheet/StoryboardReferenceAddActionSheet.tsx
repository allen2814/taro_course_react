import { Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import {
  STORYBOARD_EDITOR_PAGE,
  type StoryboardReferenceAddActionKey,
} from '@/constants/storyboardEditor'

type StoryboardReferenceAddActionSheetProps = {
  visible: boolean
  onClose: () => void
  onSelect: (action: StoryboardReferenceAddActionKey) => void
}

export function StoryboardReferenceAddActionSheet({
  visible,
  onClose,
  onSelect,
}: StoryboardReferenceAddActionSheetProps) {
  const sheet = STORYBOARD_EDITOR_PAGE.referenceAddActionSheet

  if (!visible) {
    return null
  }

  const handleSelect = (action: StoryboardReferenceAddActionKey) => {
    onSelect(action)
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[10001] box-border'>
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
                  style={{ color: sheet.actionTextColor }}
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

export function handleStoryboardReferenceAddAction(action: StoryboardReferenceAddActionKey) {
  if (action === 'history') {
    return
  }

  void Taro.showToast({ title: '从相册上传', icon: 'none' })
}
