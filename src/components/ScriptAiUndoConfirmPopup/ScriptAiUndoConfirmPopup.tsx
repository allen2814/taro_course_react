import { Text, View } from '@tarojs/components'

import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'

type ScriptAiUndoConfirmPopupProps = {
  visible: boolean
  message?: string
  confirmLabel?: string
  onClose: () => void
  onConfirm: () => void
}

export function ScriptAiUndoConfirmPopup({
  visible,
  message = '撤销AI优化，还原优化前的剧本内容？',
  confirmLabel = '确认还原',
  onClose,
  onConfirm,
}: ScriptAiUndoConfirmPopupProps) {
  const {
    undoConfirmWidth,
    undoConfirmHeight,
    undoConfirmRadius,
    undoConfirmBackground,
    undoConfirmPaddingY,
    undoConfirmPaddingX,
    undoConfirmButtonGap,
    undoConfirmCancelBackground,
    undoConfirmConfirmBackground,
    undoConfirmButtonRadius,
    undoConfirmConfirmWidth,
  } = CREATE_STORY_SCRIPT_STEP

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border flex items-center justify-center px-[48px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex w-full flex-col items-center'
        style={{
          width: `${undoConfirmWidth}px`,
          maxWidth: '100%',
          minHeight: `${undoConfirmHeight}px`,
          borderRadius: `${undoConfirmRadius}px`,
          backgroundColor: undoConfirmBackground,
          padding: `${undoConfirmPaddingY}px ${undoConfirmPaddingX}px`,
        }}
      >
        <Text
          className='self-stretch text-center text-[13px] font-medium leading-[19.5px] text-[#f7f7f7]'
        >
          {message}
        </Text>
        <View
          className='box-border flex w-full shrink-0 flex-row items-center justify-between'
          style={{ marginTop: `${undoConfirmButtonGap}px`, gap: `${undoConfirmButtonGap}px` }}
        >
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: '42px',
              paddingLeft: '16px',
              paddingRight: '16px',
              borderRadius: `${undoConfirmButtonRadius}px`,
              backgroundColor: undoConfirmCancelBackground,
            }}
            onClick={onClose}
          >
            <Text
              className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'
              style={{ whiteSpace: 'nowrap' }}
            >
              取消
            </Text>
          </View>
          <View
            className='box-border flex shrink-0 items-center justify-center'
            style={{
              width: `${undoConfirmConfirmWidth}px`,
              height: '42px',
              paddingLeft: '12px',
              paddingRight: '12px',
              borderRadius: `${undoConfirmButtonRadius}px`,
              backgroundColor: undoConfirmConfirmBackground,
            }}
            onClick={onConfirm}
          >
            <Text
              className='whitespace-nowrap text-[15px] font-medium leading-normal text-[#ffffff]'
              style={{ whiteSpace: 'nowrap' }}
            >
              {confirmLabel}
            </Text>
          </View>
        </View>
      </View>
    </View>
  )
}
