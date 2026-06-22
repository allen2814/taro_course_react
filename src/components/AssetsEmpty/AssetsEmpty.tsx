import { Text } from '@tarojs/components'

import { EmptyState } from '@/components/EmptyState/EmptyState'

type AssetsEmptyProps = {
  onStartStory: () => void
}

export function AssetsEmpty({ onStartStory }: AssetsEmptyProps) {
  return (
    <EmptyState
      action={{ label: '开启故事', onClick: onStartStory }}
      content={
        <Text className='block w-full text-center text-[14px] font-normal leading-normal text-[#8d8c91]'>
          暂无资产
        </Text>
      }
    />
  )
}
