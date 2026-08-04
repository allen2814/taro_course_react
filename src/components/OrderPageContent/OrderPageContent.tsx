import { Image, ScrollView, Text, View } from '@tarojs/components'
import { useMemo, useState } from 'react'

import { TABBAR } from '@/constants/homeImages'
import {
  MOCK_ORDER_LIST,
  ORDER_PAGE,
  ORDER_TABS,
  type OrderListItem,
  type OrderTabKey,
} from '@/constants/orderPage'

function OrderConfirmPopup({
  name,
  onCancel,
  onConfirm,
}: {
  name: string
  onCancel: () => void
  onConfirm: () => void
}) {
  const {
    width,
    height,
    radius,
    paddingTop,
    paddingX,
    paddingBottom,
    titleToDescGap,
    descToActionsGap,
    btnWidth,
    btnHeight,
    btnPaddingY,
    btnPaddingX,
    btnRadius,
    btnGap,
  } = ORDER_PAGE.confirm

  return (
    <View
      className='fixed inset-0 z-50 box-border flex items-center justify-center'
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
      onClick={onCancel}
      catchMove
    >
      <View
        className='box-border flex flex-col items-center bg-white'
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderRadius: `${radius}px`,
          padding: `${paddingTop}px ${paddingX}px ${paddingBottom}px`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Text className='w-full text-center text-[17px] font-medium leading-[25.5px] text-[#2c2c3c]'>
          确认选择
        </Text>
        <Text
          className='w-full text-center text-[13px] font-medium leading-[19.5px] text-[#74788a]'
          style={{ marginTop: `${titleToDescGap}px` }}
        >
          确定选择「{name}」进行陪伴吗？
        </Text>
        <View
          className='box-border flex w-full flex-row items-center justify-center'
          style={{ marginTop: `${descToActionsGap}px`, gap: `${btnGap}px` }}
        >
          <View
            className='box-border flex items-center justify-center'
            style={{
              width: `${btnWidth}px`,
              height: `${btnHeight}px`,
              padding: `${btnPaddingY}px ${btnPaddingX}px`,
              borderRadius: `${btnRadius}px`,
              backgroundColor: '#F5F5F5',
            }}
            onClick={onCancel}
          >
            <Text className='text-[13px] font-medium leading-normal text-[#a6a7af]'>取消</Text>
          </View>
          <View
            className='box-border flex items-center justify-center'
            style={{
              width: `${btnWidth}px`,
              height: `${btnHeight}px`,
              padding: `${btnPaddingY}px ${btnPaddingX}px`,
              borderRadius: `${btnRadius}px`,
              backgroundColor: '#8B7BFF',
            }}
            onClick={onConfirm}
          >
            <Text className='text-[13px] font-medium leading-normal text-white'>确认</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

function OrderCard({
  item,
  onClick,
}: {
  item: OrderListItem
  onClick: (item: OrderListItem) => void
}) {
  const {
    cardWidth,
    cardHeight,
    cardRadius,
    cardPaddingY,
    cardPaddingX,
    coverSize,
    coverToInfoGap,
    nameToGenderGap,
    genderIconSize,
    nameToTagsGap,
    tagsGap,
    tagsToMetaGap,
    starSize,
    starToScoreGap,
    scoreToServiceGap,
    priceRight,
    priceBottom,
    icons,
  } = ORDER_PAGE

  const genderIcon = item.gender === 'male' ? icons.male : icons.female

  return (
    <View
      className='relative box-border flex shrink-0 flex-row overflow-hidden bg-white'
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        borderRadius: `${cardRadius}px`,
        padding: `${cardPaddingY}px ${cardPaddingX}px`,
      }}
      onClick={() => onClick(item)}
    >
      <Image
        className='block shrink-0'
        style={{
          width: `${coverSize}px`,
          height: `${coverSize}px`,
          borderRadius: `${coverSize}px`,
        }}
        src={item.cover}
        mode='aspectFill'
      />

      <View
        className='box-border flex min-w-0 flex-1 flex-col'
        style={{ marginLeft: `${coverToInfoGap}px` }}
      >
        <View className='box-border flex w-full flex-row items-center'>
          <Text className='shrink text-[17px] font-medium leading-normal text-[#1e1b2e]'>
            {item.name}
          </Text>
          <Image
            className='block shrink-0'
            style={{
              width: `${genderIconSize}px`,
              height: `${genderIconSize}px`,
              marginLeft: `${nameToGenderGap}px`,
            }}
            src={genderIcon}
            mode='aspectFit'
          />
          {item.selected ? (
            <View
              className='box-border ml-auto inline-flex shrink-0 items-start'
              style={{
                padding: '2px 8px',
                borderRadius: '6px',
                backgroundColor: '#E8FBF4',
              }}
            >
              <Text className='text-[11px] font-normal leading-normal text-[#0aa66a]'>
                已选
              </Text>
            </View>
          ) : null}
        </View>

        <View
          className='box-border flex flex-row flex-wrap items-center'
          style={{ marginTop: `${nameToTagsGap}px`, gap: `${tagsGap}px` }}
        >
          {item.tags.map((tag) => (
            <View
              key={tag}
              className='box-border flex shrink-0 items-start'
              style={{
                padding: '2px 6px',
                borderRadius: '6px',
                backgroundColor: '#EDE8FF',
              }}
            >
              <Text className='text-[11px] font-normal leading-normal text-[#8b7bff]'>
                {tag}
              </Text>
            </View>
          ))}
        </View>

        <View
          className='box-border flex flex-row items-center'
          style={{ marginTop: `${tagsToMetaGap}px` }}
        >
          <Image
            className='block shrink-0'
            style={{ width: `${starSize}px`, height: `${starSize}px` }}
            src={icons.star}
            mode='aspectFit'
          />
          <Text
            className='text-[11px] font-normal leading-normal text-[#fda410]'
            style={{ marginLeft: `${starToScoreGap}px` }}
          >
            {item.rating}
          </Text>
          <Text
            className='text-[11px] font-normal leading-normal text-[#7b7790]'
            style={{ marginLeft: `${scoreToServiceGap}px` }}
          >
            已服务{item.serviceCount}人
          </Text>
        </View>
      </View>

      <View
        className='absolute box-border flex flex-row items-baseline'
        style={{
          right: `${priceRight}px`,
          bottom: `${priceBottom}px`,
        }}
      >
        <Text className='text-[13px] font-medium leading-normal text-[#ff4c30]'>¥</Text>
        <Text className='text-[19px] font-medium leading-normal text-[#ff4c30]'>
          {item.price}
        </Text>
        <Text className='text-[12px] font-normal leading-normal text-[#74788a]'>
          /{item.duration}
        </Text>
      </View>
    </View>
  )
}

function filterList(tab: OrderTabKey, list: OrderListItem[]) {
  if (tab === 'all') return list
  if (tab === 'recommend') return list.filter((item) => item.recommend)
  return list.filter((item) => item.category === tab)
}

export function OrderPageContent() {
  const [activeTab, setActiveTab] = useState<OrderTabKey>('all')
  const [list, setList] = useState(MOCK_ORDER_LIST)
  const [pendingItem, setPendingItem] = useState<OrderListItem | null>(null)
  const {
    heroWidth,
    heroHeight,
    tabTop,
    tabWidth,
    tabHeight,
    tabRadius,
    tabGap,
    tabToListGap,
    listPaddingX,
    cardGap,
    icons,
  } = ORDER_PAGE

  const filteredList = useMemo(() => filterList(activeTab, list), [activeTab, list])

  const handleConfirm = () => {
    if (!pendingItem) return
    setList((prev) =>
      prev.map((item) => ({
        ...item,
        selected: item.id === pendingItem.id,
      })),
    )
    setPendingItem(null)
  }

  return (
    <View className='relative box-border flex h-full w-full flex-col overflow-hidden bg-[#f7f7f7]'>
      <Image
        className='absolute left-0 top-0 z-0 block'
        style={{
          width: `${heroWidth}px`,
          maxWidth: '100%',
          height: `${heroHeight}px`,
        }}
        src={icons.heroBg}
        mode='aspectFill'
      />

      <View
        className='relative z-1 box-border flex w-full flex-row'
        style={{
          marginTop: `${tabTop}px`,
          paddingLeft: `${listPaddingX}px`,
          paddingRight: `${listPaddingX}px`,
          gap: `${tabGap}px`,
        }}
      >
        {ORDER_TABS.map((tab) => {
          const selected = activeTab === tab.key
          return (
            <View
              key={tab.key}
              className='box-border flex shrink-0 items-center justify-center'
              style={{
                width: `${tabWidth}px`,
                height: `${tabHeight}px`,
                padding: `${ORDER_PAGE.tabPadding}px`,
                borderRadius: `${tabRadius}px`,
                backgroundColor: selected ? '#8B7BFF' : '#FFF',
                boxShadow: selected ? 'none' : '0 1px 4.2px 0 #F3EFFA',
              }}
              onClick={() => setActiveTab(tab.key)}
            >
              <Text
                className={
                  selected
                    ? 'text-[13px] font-medium leading-normal text-white'
                    : 'text-[13px] font-normal leading-normal text-[#333333]'
                }
              >
                {tab.label}
              </Text>
            </View>
          )
        })}
      </View>

      <ScrollView
        scrollY
        enhanced
        showScrollbar={false}
        className='relative z-1 box-border'
        style={{
          marginTop: `${tabToListGap}px`,
          paddingLeft: `${listPaddingX}px`,
          paddingRight: `${listPaddingX}px`,
          height: `calc(100vh - ${TABBAR.height}px - ${tabTop}px - ${tabHeight}px - ${tabToListGap}px)`,
        }}
      >
        <View
          className='box-border flex w-full flex-col'
          style={{ gap: `${cardGap}px`, paddingBottom: '16px' }}
        >
          {filteredList.map((item) => (
            <OrderCard key={item.id} item={item} onClick={setPendingItem} />
          ))}
        </View>
      </ScrollView>

      {pendingItem ? (
        <OrderConfirmPopup
          name={pendingItem.name}
          onCancel={() => setPendingItem(null)}
          onConfirm={handleConfirm}
        />
      ) : null}
    </View>
  )
}
