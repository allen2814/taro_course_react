import { Image, View } from '@tarojs/components'
import type { PropsWithChildren } from 'react'

import { PageNavHeader } from '@/components/PageNavHeader/PageNavHeader'
import { HOME_BG } from '@/constants/homeImages'
import { PAGE_HEADER } from '@/constants/pageHeader'

type SecondaryPageLayoutProps = PropsWithChildren<{
  title: string
  /** 纯色背景，传入后不再使用首页背景图 */
  backgroundColor?: string
  /** 自定义背景图，优先级高于 backgroundColor */
  backgroundImage?: string
  headerToContentGap?: number
  showBack?: boolean
  backLabel?: string
  backLabelGap?: number
  titleIcon?: string
  titleIconSize?: number
  titleIconGap?: number
  onTitleClick?: () => void
}>

export function SecondaryPageLayout({
  title,
  children,
  backgroundColor,
  backgroundImage,
  headerToContentGap = 0,
  showBack = true,
  backLabel,
  backLabelGap,
  titleIcon,
  titleIconSize,
  titleIconGap,
  onTitleClick,
}: SecondaryPageLayoutProps) {
  return (
    <View className='relative box-border h-screen w-full'>
      {backgroundImage ? (
        <View className='pointer-events-none absolute inset-0 overflow-hidden'>
          <Image className='block h-full w-full' src={backgroundImage} mode='aspectFill' />
        </View>
      ) : backgroundColor ? (
        <View
          className='pointer-events-none absolute inset-0'
          style={{ backgroundColor }}
        />
      ) : (
        <View className='pointer-events-none absolute inset-0 overflow-hidden'>
          <Image className='block h-full w-full' src={HOME_BG} mode='aspectFill' />
        </View>
      )}
      <View className='relative z-1 box-border h-full w-full'>
        <View style={{ paddingTop: `${PAGE_HEADER.regionTop}px` }}>
          <PageNavHeader
            title={title}
            showBack={showBack}
            backLabel={backLabel}
            backLabelGap={backLabelGap}
            titleIcon={titleIcon}
            titleIconSize={titleIconSize}
            titleIconGap={titleIconGap}
            onTitleClick={onTitleClick}
          />
          {headerToContentGap > 0 || children ? (
            <View style={headerToContentGap > 0 ? { marginTop: `${headerToContentGap}px` } : undefined}>
              {children}
            </View>
          ) : null}
        </View>
      </View>
    </View>
  )
}
