import { Text } from '@tarojs/components'

import { EmptyState } from '@/components/EmptyState/EmptyState'

export function AssetSearchEmpty() {
  return (
    <EmptyState
      content={
        <Text
          className='text-[16px] font-normal leading-normal'
          style={{ width: '100%', textAlign: 'center' }}
        >
          <Text className='text-[#f7f7f7]'>请输入</Text>
          <Text className='text-[#6366f1]'>关键字</Text>
          <Text className='text-[#f7f7f7]'>并点击</Text>
          <Text className='text-[#6366f1]'>搜索按钮</Text>
        </Text>
      }
    />
  )
}
