import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { PAGE_HEADER } from '@/constants/pageHeader'

type PageNavHeaderProps = {
  title: string
  showBack?: boolean
}

export function PageNavHeader({ title, showBack = false }: PageNavHeaderProps) {
  const { backIcon, backSize, backLeft } = PAGE_HEADER

  const handleBack = () => {
    void Taro.navigateBack()
  }

  return (
    <View className='relative box-border w-full' style={{ minHeight: '22.1px' }}>
      {showBack ? (
        <View
          className='absolute top-1/2 box-border flex -translate-y-1/2 items-center justify-center'
          style={{
            left: `${backLeft}px`,
            width: `${backSize}px`,
            height: `${backSize}px`,
          }}
          onClick={handleBack}
        >
          <Image
            className='block'
            style={{ width: `${backSize}px`, height: `${backSize}px` }}
            src={backIcon}
            mode='aspectFit'
          />
        </View>
      ) : null}
      <Text className='block text-center text-[17px] font-medium leading-[22.1px] text-[#f7f7f7]'>
        {title}
      </Text>
    </View>
  )
}
