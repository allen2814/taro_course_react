import { Image, Text, View } from '@tarojs/components'

import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

export function CreateStoryAssetsStep() {
  const { dividerToContentGap, paddingX, animationSize, titleToAnimationGap, animationImage } =
    CREATE_STORY_ASSETS_STEP

  return (
    <View
      className='box-border flex w-full flex-col items-center justify-center'
      style={{
        marginTop: `${dividerToContentGap}px`,
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
        minHeight: '420px',
      }}
    >
      <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>资产解析中</Text>
      <View style={{ marginTop: `${titleToAnimationGap}px` }}>
        <Image
          className='block'
          style={{ width: `${animationSize}px`, height: `${animationSize}px` }}
          src={animationImage}
          mode='aspectFit'
        />
      </View>
    </View>
  )
}
