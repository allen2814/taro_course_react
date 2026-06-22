import { Image, Text, View } from '@tarojs/components'

import { Banner } from '@/components/Banner/Banner'
import { CREATE_STORY_PAGE, type VideoAspectRatio } from '@/constants/createStory'

type CreateStoryVideoRatioProps = {
  value: VideoAspectRatio
  onChange: (value: VideoAspectRatio) => void
}

export function CreateStoryVideoRatio({ value, onChange }: CreateStoryVideoRatioProps) {
  const { contentWidth, fieldRadius, fieldBackground, videoRatio } = CREATE_STORY_PAGE

  return (
    <View>
      <Banner title='视频比例' />
      <View
        className='box-border flex flex-row items-center justify-between'
        style={{
          width: `${contentWidth}px`,
          height: `${videoRatio.containerHeight}px`,
          padding: '12px 16px',
          borderRadius: `${fieldRadius}px`,
          backgroundColor: fieldBackground,
        }}
      >
        {videoRatio.options.map((option) => {
          const selected = value === option.key

          return (
            <View
              key={option.key}
              className={`box-border flex flex-col items-center justify-center rounded-[12px] ${
                selected ? 'border border-solid border-[#6366F1] bg-[#6366f10f]' : ''
              }`}
              style={{
                width: `${videoRatio.cardWidth}px`,
                height: `${videoRatio.cardHeight}px`,
                padding: selected ? '20px 0' : undefined,
              }}
              onClick={() => onChange(option.key)}
            >
              <Image
                className='block shrink-0'
                style={{
                  width: `${videoRatio.iconSize}px`,
                  height: `${videoRatio.iconSize}px`,
                }}
                src={selected ? option.iconSelected : option.iconDefault}
                mode='aspectFit'
              />
              <Text
                className={`mt-[4px] self-stretch text-center text-[13px] font-normal leading-normal ${
                  selected ? 'text-[#f7f7f7]' : 'text-[#a5a5a5]'
                }`}
              >
                {option.label}
              </Text>
            </View>
          )
        })}
      </View>
    </View>
  )
}
