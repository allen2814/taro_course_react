import { Text } from '@tarojs/components'

import { EmptyState } from '@/components/EmptyState/EmptyState'

type RecordListEmptyProps = {
  title: string
  subtitle: string
}

export function RecordListEmpty({ title, subtitle }: RecordListEmptyProps) {
  return (
    <EmptyState
      content={
        <>
          <Text
            className='text-[16px] font-normal leading-normal text-[#f7f7f7]'
            style={{ width: '100%', textAlign: 'center' }}
          >
            {title}
          </Text>
          <Text
            className='mt-[8px] text-[14px] font-normal leading-normal text-[#8d8c91]'
            style={{ width: '100%', textAlign: 'center' }}
          >
            {subtitle}
          </Text>
        </>
      }
    />
  )
}
