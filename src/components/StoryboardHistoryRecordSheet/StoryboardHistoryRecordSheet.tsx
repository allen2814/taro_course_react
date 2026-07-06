import { View } from '@tarojs/components'

import { HistoryRecordBrowse } from '@/components/HistoryRecordBrowse/HistoryRecordBrowse'

type StoryboardHistoryRecordSheetProps = {
  visible: boolean
  onClose: () => void
}

export function StoryboardHistoryRecordSheet({
  visible,
  onClose,
}: StoryboardHistoryRecordSheetProps) {
  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10002] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        catchMove
        onClick={(event) => event.stopPropagation()}
      >
        <HistoryRecordBrowse layout='sheet' active={visible} />
      </View>
    </View>
  )
}
