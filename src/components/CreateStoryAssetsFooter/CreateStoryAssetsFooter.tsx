import { Image, Text, View } from '@tarojs/components'

import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

type CreateStoryAssetsFooterProps = {
  onPrev: () => void
  onStoryboard: () => void
}

export function CreateStoryAssetsFooter({ onPrev, onStoryboard }: CreateStoryAssetsFooterProps) {
  const {
    footerAreaHeight,
    footerAreaBackground,
    footerBottom,
    prevButtonWidth,
    prevButtonHeight,
    prevButtonRadius,
    prevButtonBorderColor,
    storyboardButtonWidth,
    storyboardButtonHeight,
    storyboardPoints,
    icons,
  } = CREATE_STORY_ASSETS_STEP

  return (
    <View
      className='fixed bottom-0 left-0 z-10 box-border w-full'
      style={{ height: `${footerAreaHeight}px`, backgroundColor: footerAreaBackground }}
    >
      <View
        className='absolute left-0 box-border flex w-full flex-row items-center justify-between px-[16px]'
        style={{ bottom: `${footerBottom}px`, height: `${storyboardButtonHeight}px` }}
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
        <View
          className='box-border flex flex-row items-center justify-center [background:linear-gradient(90deg,#667AFF_0%,#8B39FF_100%)]'
          style={{
            width: `${storyboardButtonWidth}px`,
            height: `${storyboardButtonHeight}px`,
            borderRadius: `${prevButtonRadius}px`,
            gap: '8px',
          }}
          onClick={onStoryboard}
        >
          <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>分镜表生成</Text>
          <Image
            className='block shrink-0'
            style={{ width: `${icons.starSize}px`, height: `${icons.starSize}px` }}
            src={icons.star}
            mode='aspectFit'
          />
          <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
            {storyboardPoints}
          </Text>
        </View>
      </View>
    </View>
  )
}
