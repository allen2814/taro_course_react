import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { PAGE_HEADER } from '@/constants/pageHeader'

type PageNavHeaderProps = {
  title: string
  showBack?: boolean
  backLabel?: string
  backLabelGap?: number
  titleIcon?: string
  titleIconSize?: number
  titleIconGap?: number
  onTitleClick?: () => void
}

export function PageNavHeader({
  title,
  showBack = false,
  backLabel,
  backLabelGap = 6,
  titleIcon,
  titleIconSize = 22,
  titleIconGap = 4,
  onTitleClick,
}: PageNavHeaderProps) {
  const { backIcon, backSize, backLeft } = PAGE_HEADER

  const handleBack = () => {
    void Taro.navigateBack()
  }

  return (
    <View className='relative box-border w-full' style={{ minHeight: '22.1px' }}>
      {showBack ? (
        <View
          className='absolute top-1/2 box-border flex -translate-y-1/2 flex-row items-center'
          style={{ left: `${backLeft}px` }}
        >
          <View
            className='box-border flex items-center justify-center'
            style={{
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
          {backLabel ? (
            <Text
              className='text-[15px] font-normal leading-normal text-[#f7f7f7]'
              style={{ marginLeft: `${backLabelGap}px` }}
            >
              {backLabel}
            </Text>
          ) : null}
        </View>
      ) : null}
      <View
        className='box-border flex flex-row items-center justify-center'
        onClick={onTitleClick}
      >
        <Text className='text-center text-[17px] font-medium leading-[22.1px] text-[#f7f7f7]'>
          {title}
        </Text>
        {titleIcon ? (
          <Image
            className='block shrink-0'
            style={{
              width: `${titleIconSize}px`,
              height: `${titleIconSize}px`,
              marginLeft: `${titleIconGap}px`,
            }}
            src={titleIcon}
            mode='aspectFit'
          />
        ) : null}
      </View>
    </View>
  )
}
