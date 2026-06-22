import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'

type CreateStoryScriptFooterProps = {
  hasContent: boolean
  onPrev: () => void
  onAnalyze: () => void
}

export function CreateStoryScriptFooter({
  hasContent,
  onPrev,
  onAnalyze,
}: CreateStoryScriptFooterProps) {
  const {
    footerBottom,
    prevButtonWidth,
    prevButtonHeight,
    prevButtonRadius,
    prevButtonBorderColor,
    analyzeButtonWidth,
    analyzeButtonHeight,
    icons,
  } = CREATE_STORY_SCRIPT_STEP

  return (
    <View
      className='fixed left-0 z-10 box-border flex w-full flex-row items-center justify-between px-[16px]'
      style={{ bottom: `${footerBottom}px`, height: `${analyzeButtonHeight}px` }}
    >
      <View
        className='box-border flex items-center justify-center border border-solid'
        style={{
          width: `${prevButtonWidth}px`,
          height: `${prevButtonHeight}px`,
          borderRadius: `${prevButtonRadius}px`,
          borderColor: prevButtonBorderColor,
        }}
        onClick={onPrev}
      >
        <Text className='text-[15px] font-medium leading-normal text-[#6366f1]'>上一步</Text>
      </View>
      <Image
        className='block shrink-0'
        style={{ width: `${analyzeButtonWidth}px`, height: `${analyzeButtonHeight}px` }}
        src={hasContent ? icons.analyzeActive : icons.analyzeDisabled}
        mode='aspectFit'
        onClick={() => {
          if (!hasContent) return
          onAnalyze()
        }}
      />
    </View>
  )
}
