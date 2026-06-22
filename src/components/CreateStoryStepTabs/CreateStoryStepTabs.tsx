import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { CREATE_STORY_PAGE, isCreateStepUnlocked } from '@/constants/createStory'

type CreateStoryStepTabsProps = {
  activeStep: number
  maxCompletedStep: number
  onChange: (stepIndex: number) => void
}

export function CreateStoryStepTabs({
  activeStep,
  maxCompletedStep,
  onChange,
}: CreateStoryStepTabsProps) {
  const { steps, tabGap, lockIcon, lockIconSize, selectedIndicatorGap } =
    CREATE_STORY_PAGE

  const handleTabClick = (index: number) => {
    if (!isCreateStepUnlocked(index, maxCompletedStep)) {
      void Taro.showToast({ title: '请先完成上一步', icon: 'none' })
      return
    }
    onChange(index)
  }

  return (
    <View className='box-border w-full'>
      <ScrollView scrollX enhanced enableFlex showScrollbar={false} className='box-border w-full'>
        <View className='box-border flex flex-row items-start px-[16px]'>
          {steps.map((step, index) => {
            const selected = activeStep === index
            const locked = !isCreateStepUnlocked(index, maxCompletedStep)

            return (
              <View
                key={step.key}
                className='box-border flex shrink-0 flex-col items-center'
                style={index < steps.length - 1 ? { marginRight: `${tabGap}px` } : undefined}
                onClick={() => handleTabClick(index)}
              >
                <View className='box-border flex flex-row items-center'>
                  {locked ? (
                    <Image
                      className='mr-[4px] block shrink-0'
                      style={{ width: `${lockIconSize}px`, height: `${lockIconSize}px` }}
                      src={lockIcon}
                      mode='aspectFit'
                    />
                  ) : null}
                  <Text
                    className={
                      selected
                        ? 'text-[15px] font-medium leading-normal text-[#6366f1]'
                        : 'text-[13px] font-medium leading-normal text-[#8d8c91]'
                    }
                  >
                    {step.label}
                  </Text>
                </View>
                <View
                  className='rounded-[2px] bg-[#6366F1]'
                  style={{
                    width: '16px',
                    height: '3px',
                    marginTop: `${selectedIndicatorGap}px`,
                    opacity: selected ? 1 : 0,
                  }}
                />
              </View>
            )
          })}
        </View>
      </ScrollView>

      <View
        className='box-border w-full border-t border-solid'
        style={{
          borderTopColor: CREATE_STORY_PAGE.dividerColor,
        }}
      />
    </View>
  )
}
