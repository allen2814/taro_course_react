import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { HomeCoverCarousel } from '@/components/HomeCoverCarousel/HomeCoverCarousel'
import { HOME_CAROUSEL } from '@/constants/homeCarousel'
import { createStoryAssetId, getCreateStoryPath } from '@/utils/storyAssetStore'

const { regionTop, cardHeight, sideDrop, heroTextMarginTop, heroBottomEffect } = HOME_CAROUSEL
const carouselHeight = cardHeight + sideDrop
const heroBottomEffectTop =
  carouselHeight + heroTextMarginTop - heroBottomEffect.titleGap - heroBottomEffect.height

export function HomeHeroSection() {
  const handleStartStory = () => {
    void Taro.navigateTo({ url: getCreateStoryPath(createStoryAssetId()) })
  }

  return (
    <View className='absolute left-0 box-border w-full' style={{ top: `${regionTop}px` }}>
      <View className='relative box-border w-full'>
        <Image
          className='pointer-events-none absolute left-1/2 box-border -translate-x-1/2'
          style={{
            top: `${heroBottomEffectTop}px`,
            width: `${heroBottomEffect.width}px`,
            height: `${heroBottomEffect.height}px`,
            zIndex: 1,
          }}
          src={heroBottomEffect.image}
          mode='aspectFill'
        />

        <View className='relative z-[2] box-border w-full'>
          <HomeCoverCarousel />
        </View>

        <View
          className='relative z-[2] box-border flex w-full flex-col self-stretch px-[16px]'
          style={{ marginTop: `${heroTextMarginTop}px` }}
        >
        <Text className='self-stretch text-center text-[25px] font-medium leading-normal text-[#f7f7f7]'>
          一句话生成你的短剧
        </Text>

        <Text className='mt-[12px] self-stretch text-center text-[13px] font-normal leading-[18.2px] text-[#d0d0d0]'>
          无需专业剪辑知识{'\n'}AI 自动完成剧本、角色一致性及超清渲染
        </Text>

        <View
          className='mx-auto mt-[30px] box-border flex h-[52px] w-[250px] items-center justify-center rounded-[26px] [background:linear-gradient(90deg,#667AFF_0%,#8B39FF_100%)]'
          onClick={handleStartStory}
        >
          <Text className='text-[15px] font-bold leading-normal text-white'>立即开启新故事</Text>
        </View>
        </View>
      </View>
    </View>
  )
}
