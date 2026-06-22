import { Text } from '@tarojs/components'

type BannerProps = {
  title: string
}

export function Banner({ title }: BannerProps) {
  return (
    <Text className='mb-[12px] block text-[15px] font-medium leading-normal text-[#f7f7f7]'>
      {title}
    </Text>
  )
}
