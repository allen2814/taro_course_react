import { Image, Text, View } from '@tarojs/components'

import { StarPointsLabel } from '@/components/StarPointsLabel/StarPointsLabel'
import { CREATE_STORY_STORYBOARD_STEP } from '@/constants/createStoryStoryboard'

type CreateStoryStoryboardFooterProps = {
  isTableGenerating: boolean
  storyboardCount: number
  canCompose: boolean
  onPrev: () => void
  onBatchGenerate: () => void
  onCompose: () => void
}

export function CreateStoryStoryboardFooter({
  isTableGenerating,
  storyboardCount,
  canCompose,
  onPrev,
  onBatchGenerate,
  onCompose,
}: CreateStoryStoryboardFooterProps) {
  const {
    footerAreaHeight,
    footerAreaBackground,
    footerBottom,
    footerButtonGap,
    prevButtonSize,
    prevButtonIcon,
    batchButtonWidth,
    batchButtonHeight,
    batchButtonRadius,
    batchButtonBackground,
    batchButtonDisabledOpacity,
    batchButtonPaddingX,
    batchButtonContentGap,
    batchGeneratePoints,
    composeButtonWidth,
    composeButtonHeight,
    composeButtonRadius,
    composeButtonBorderColor,
    composeButtonDisabledTextColor,
    icons,
  } = CREATE_STORY_STORYBOARD_STEP

  const handleBatchGenerate = () => {
    if (isTableGenerating) {
      return
    }
    onBatchGenerate()
  }

  const handleCompose = () => {
    if (isTableGenerating || !canCompose) {
      return
    }
    onCompose()
  }

  return (
    <View
      className='fixed bottom-0 left-0 z-10 box-border w-full'
      style={{ height: `${footerAreaHeight}px`, backgroundColor: footerAreaBackground }}
    >
      <View
        className='absolute left-0 box-border flex w-full flex-row items-center justify-center px-[16px]'
        style={{ bottom: `${footerBottom}px`, gap: `${footerButtonGap}px` }}
      >
        <View
          className='box-border flex shrink-0 items-center justify-center'
          style={{
            width: `${prevButtonSize}px`,
            height: `${prevButtonSize}px`,
          }}
          onClick={onPrev}
        >
          <Image
            className='block'
            style={{ width: `${prevButtonSize}px`, height: `${prevButtonSize}px` }}
            src={prevButtonIcon}
            mode='aspectFit'
          />
        </View>

        <View
          className='box-border flex shrink-0 flex-row flex-nowrap items-center justify-center'
          style={{
            width: `${batchButtonWidth}px`,
            height: `${batchButtonHeight}px`,
            paddingLeft: `${batchButtonPaddingX}px`,
            paddingRight: `${batchButtonPaddingX}px`,
            gap: `${batchButtonContentGap}px`,
            borderRadius: `${batchButtonRadius}px`,
            backgroundColor: batchButtonBackground,
            opacity: isTableGenerating ? batchButtonDisabledOpacity : 1,
          }}
          onClick={handleBatchGenerate}
        >
          <Text className='shrink-0 whitespace-nowrap text-[15px] font-bold leading-none text-[#ffffff]'>
            {isTableGenerating ? '批量生成分镜' : `批量生成分镜(${storyboardCount})`}
          </Text>
          {!isTableGenerating ? (
            <StarPointsLabel
              label={String(batchGeneratePoints)}
              starIcon={icons.star}
              starSize={icons.starSize}
              gap={2}
              textClassName='shrink-0 whitespace-nowrap text-[11px] font-medium leading-none text-[#ffffff]'
            />
          ) : null}
        </View>

        <View
          className='box-border flex shrink-0 items-center justify-center border border-solid'
          style={{
            width: `${composeButtonWidth}px`,
            height: `${composeButtonHeight}px`,
            borderRadius: `${composeButtonRadius}px`,
            borderColor: canCompose && !isTableGenerating ? '#6366F1' : composeButtonBorderColor,
          }}
          onClick={handleCompose}
        >
          <Text
            className='text-[15px] font-medium leading-normal'
            style={{
              color: canCompose && !isTableGenerating ? '#f7f7f7' : composeButtonDisabledTextColor,
            }}
          >
            合成正片
          </Text>
        </View>
      </View>
    </View>
  )
}
