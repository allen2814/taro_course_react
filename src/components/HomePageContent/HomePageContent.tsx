import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useMemo, useState } from 'react'

import {
  COMPANION_TAG_STYLE,
  HOME_PAGE,
  MOCK_COMPANIONS,
  type CompanionListItem,
  type CompanionTagType,
} from '@/constants/homeImages'

function withRandomTags(items: CompanionListItem[]): CompanionListItem[] {
  return items.map((item) => ({
    ...item,
    tag: (Math.random() > 0.5 ? 'voice' : 'text') as CompanionTagType,
  }))
}

function CompanionCard({ item }: { item: CompanionListItem }) {
  const tagStyle = COMPANION_TAG_STYLE[item.tag]
  const {
    listItemWidth,
    listItemHeight,
    listItemRadius,
    coverHeight,
    nameToDescGap,
    descToTagGap,
    tagToBottomGap,
    tagPaddingY,
    tagPaddingX,
    tagRadius,
  } = HOME_PAGE

  return (
    <View
      className='box-border flex shrink-0 flex-col overflow-hidden bg-white'
      style={{
        width: `${listItemWidth}px`,
        height: `${listItemHeight}px`,
        borderRadius: `${listItemRadius}px`,
      }}
      onClick={() => {
        void Taro.showToast({ title: item.name, icon: 'none' })
      }}
    >
      <Image
        className='block'
        style={{
          width: `${listItemWidth}px`,
          height: `${coverHeight}px`,
          borderTopLeftRadius: `${listItemRadius}px`,
          borderTopRightRadius: `${listItemRadius}px`,
        }}
        src={item.cover}
        mode='aspectFill'
      />
      <View
        className='box-border flex min-h-0 flex-1 flex-col px-[6px] pt-[6px]'
        style={{ paddingBottom: `${tagToBottomGap}px` }}
      >
        <Text className='self-stretch text-[13px] font-medium leading-normal text-[#2c2c3c]'>
          {item.name}
        </Text>
        <Text
          className='self-stretch text-[11px] font-normal leading-normal text-[#a6a7af]'
          style={{ marginTop: `${nameToDescGap}px` }}
        >
          {item.description}
        </Text>
        <View
          className='box-border inline-flex flex-col items-start self-start'
          style={{
            marginTop: 'auto',
            padding: `${tagPaddingY}px ${tagPaddingX}px`,
            borderRadius: `${tagRadius}px`,
            backgroundColor: tagStyle.background,
          }}
        >
          <Text
            className='text-[10px] font-medium leading-normal'
            style={{ color: tagStyle.color }}
          >
            {tagStyle.label}
          </Text>
        </View>
      </View>
    </View>
  )
}

export function HomePageContent() {
  const {
    paddingX,
    heroWidth,
    heroHeight,
    decoTop,
    decoWidth,
    decoHeight,
    decoToBannerGap,
    bannerWidth,
    bannerHeight,
    featureTop,
    featureWidth,
    featureHeight,
    featureGap,
    featureToSectionGap,
    sectionToListGap,
    refreshSize,
    refreshToMoreGap,
    moreToArrowGap,
    arrowWidth,
    arrowHeight,
    listItemHeight,
    listItemGapX,
    listItemGapY,
    icons,
  } = HOME_PAGE

  const [companions, setCompanions] = useState(() => withRandomTags([...MOCK_COMPANIONS]))

  const listHeight = listItemHeight * 2 + listItemGapY
  const bannerTop = decoTop + decoHeight + decoToBannerGap

  const handleRefresh = () => {
    setCompanions(withRandomTags([...MOCK_COMPANIONS]))
    void Taro.showToast({ title: '已刷新', icon: 'none' })
  }

  const handleMore = () => {
    void Taro.showToast({ title: '更多', icon: 'none' })
  }

  const handleFeatureClick = (type: 'voice' | 'text') => {
    void Taro.showToast({
      title: type === 'voice' ? '语音陪聊' : '文字陪聊',
      icon: 'none',
    })
  }

  const handleBannerClick = () => {
    void Taro.showToast({ title: '遇见懂你的TA', icon: 'none' })
  }

  const columns = useMemo(() => {
    const result: CompanionListItem[][] = []
    for (let i = 0; i < companions.length; i += 2) {
      result.push(companions.slice(i, i + 2))
    }
    return result
  }, [companions])

  /** 区块标题行高约 22，底部留白便于滚出 tabbar 遮挡 */
  const sectionTitleHeight = 22
  const contentHeight =
    featureTop +
    featureHeight +
    featureToSectionGap +
    sectionTitleHeight +
    sectionToListGap +
    listHeight +
    16

  return (
    <ScrollView
      scrollY
      enhanced
      showScrollbar={false}
      className='relative box-border h-full w-full bg-[#f7f7f7]'
    >
      <View className='relative box-border w-full' style={{ height: `${contentHeight}px` }}>
        <Image
          className='absolute left-0 top-0 block'
          style={{ width: `${heroWidth}px`, height: `${heroHeight}px`, maxWidth: '100%' }}
          src={icons.heroBg}
          mode='aspectFill'
        />

        <Image
          className='absolute block'
          style={{
            top: `${decoTop}px`,
            left: `${paddingX}px`,
            width: `${decoWidth}px`,
            height: `${decoHeight}px`,
            zIndex: 2,
          }}
          src={icons.deco}
          mode='aspectFit'
        />

        <Image
          className='absolute block'
          style={{
            top: `${bannerTop}px`,
            left: `${paddingX}px`,
            width: `${bannerWidth}px`,
            height: `${bannerHeight}px`,
            zIndex: 2,
          }}
          src={icons.bottomBanner}
          mode='aspectFit'
          onClick={handleBannerClick}
        />

        <View
          className='absolute left-0 box-border w-full'
          style={{
            top: `${featureTop}px`,
            paddingLeft: `${paddingX}px`,
            paddingRight: `${paddingX}px`,
          }}
        >
          <View className='box-border flex w-full flex-row' style={{ gap: `${featureGap}px` }}>
            <Image
              className='block shrink-0'
              style={{ width: `${featureWidth}px`, height: `${featureHeight}px` }}
              src={icons.featureVoice}
              mode='aspectFill'
              onClick={() => handleFeatureClick('voice')}
            />
            <Image
              className='block shrink-0'
              style={{ width: `${featureWidth}px`, height: `${featureHeight}px` }}
              src={icons.featureText}
              mode='aspectFill'
              onClick={() => handleFeatureClick('text')}
            />
          </View>

          <View
            className='box-border flex w-full flex-row items-center justify-between'
            style={{ marginTop: `${featureToSectionGap}px` }}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#2c2c3c]'>推荐陪伴</Text>
            <View className='box-border flex flex-row items-center'>
              <Image
                className='block'
                style={{ width: `${refreshSize}px`, height: `${refreshSize}px` }}
                src={icons.refresh}
                mode='aspectFit'
                onClick={handleRefresh}
              />
              <View
                className='box-border flex flex-row items-center'
                style={{ marginLeft: `${refreshToMoreGap}px` }}
                onClick={handleMore}
              >
                <Text className='text-[13px] font-normal leading-normal text-[#74788a]'>更多</Text>
                <Image
                  className='block'
                  style={{
                    width: `${arrowWidth}px`,
                    height: `${arrowHeight}px`,
                    marginLeft: `${moreToArrowGap}px`,
                  }}
                  src={icons.moreArrow}
                  mode='aspectFit'
                />
              </View>
            </View>
          </View>

          <ScrollView
            scrollX
            enhanced
            showScrollbar={false}
            className='box-border w-full'
            style={{ marginTop: `${sectionToListGap}px`, height: `${listHeight}px` }}
          >
            <View
              className='box-border flex flex-row'
              style={{ gap: `${listItemGapX}px`, height: `${listHeight}px` }}
            >
              {columns.map((column, columnIndex) => (
                <View
                  key={`col-${columnIndex}`}
                  className='box-border flex shrink-0 flex-col'
                  style={{ gap: `${listItemGapY}px` }}
                >
                  {column.map((item) => (
                    <CompanionCard key={item.id} item={item} />
                  ))}
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </ScrollView>
  )
}
