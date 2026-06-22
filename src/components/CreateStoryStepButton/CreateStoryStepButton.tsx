import { Text, View } from '@tarojs/components'

import { CREATE_STORY_PAGE } from '@/constants/createStory'

type CreateStoryStepButtonProps = {
  label: string
  onClick: () => void
}

export function CreateStoryStepButton({ label, onClick }: CreateStoryStepButtonProps) {
  const { contentWidth, footerButtonHeight, footerButtonBottom, footerButtonRadius } =
    CREATE_STORY_PAGE

  return (
    <View
      className='fixed left-0 z-10 box-border flex w-full justify-center px-[16px]'
      style={{ bottom: `${footerButtonBottom}px` }}
    >
      <View
        className='box-border flex items-center justify-center [background:linear-gradient(90deg,#667AFF_0%,#8B39FF_100%)]'
        style={{
          width: `${contentWidth}px`,
          height: `${footerButtonHeight}px`,
          borderRadius: `${footerButtonRadius}px`,
        }}
        onClick={onClick}
      >
        <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>{label}</Text>
      </View>
    </View>
  )
}
