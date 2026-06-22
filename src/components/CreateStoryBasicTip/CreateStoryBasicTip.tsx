import { Text, View } from '@tarojs/components'

import { CREATE_STORY_PAGE } from '@/constants/createStory'

export function CreateStoryBasicTip() {
  const { tipGap, basicTip } = CREATE_STORY_PAGE

  return (
    <View className='box-border w-full px-[16px]' style={{ marginTop: `${tipGap}px` }}>
      <Text
        className='box-border w-full text-[13px] font-normal leading-normal'
        style={{ color: basicTip.prefixColor }}
      >
        {basicTip.prefix}
        <Text style={{ color: basicTip.contentColor }}>{basicTip.content}</Text>
      </Text>
    </View>
  )
}
