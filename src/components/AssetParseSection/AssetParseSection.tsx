import { Image, Text, View } from '@tarojs/components'

import {
  CREATE_STORY_ASSETS_STEP,
  type AssetParseListItem,
} from '@/constants/createStoryAssets'

type AssetParseSectionProps = {
  title: string
  addLabel: string
  items: AssetParseListItem[]
  collapsed: boolean
  generatingItemIds?: string[]
  generatingProgress?: Record<string, number>
  onToggle: () => void
  onAdd: () => void
  onEdit: (item: AssetParseListItem) => void
}

export function AssetParseSection({
  title,
  addLabel,
  items,
  collapsed,
  generatingItemIds = [],
  generatingProgress = {},
  onToggle,
  onAdd,
  onEdit,
}: AssetParseSectionProps) {
  const {
    contentWidth,
    headerToListGap,
    listItemSize,
    listItemGap,
    listItemNameLeft,
    listItemNameBottom,
    listItemEditTop,
    listItemEditRight,
    listItemEditSize,
    listItemGeneratingAnimationSize,
    listItemGeneratingAnimationGap,
    listItemGeneratingBackground,
    listItemGeneratingTextColor,
    animationImage,
    collapsedRowCount,
    icons,
  } = CREATE_STORY_ASSETS_STEP

  const visibleItems =
    items.length < collapsedRowCount || !collapsed ? items : items.slice(0, collapsedRowCount)
  const showCollapseControl = items.length >= collapsedRowCount

  return (
    <View className='box-border w-full'>
      <View className='box-border flex w-full flex-row items-center justify-between'>
        <View
          className='box-border flex flex-row items-center'
          onClick={showCollapseControl ? onToggle : undefined}
        >
          <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>
            {title} ({items.length})
          </Text>
          {showCollapseControl ? (
            <Image
              className='block shrink-0'
              style={{
                width: `${icons.chevronSize}px`,
                height: `${icons.chevronSize}px`,
                marginLeft: `${icons.chevronGap}px`,
              }}
              src={collapsed ? icons.chevronCollapsed : icons.chevronExpanded}
              mode='aspectFit'
            />
          ) : null}
        </View>

        <View className='box-border flex flex-row items-center' onClick={onAdd}>
          <Image
            className='block shrink-0'
            style={{ width: `${icons.addSize}px`, height: `${icons.addSize}px` }}
            src={icons.add}
            mode='aspectFit'
          />
          <Text
            className='text-[13px] font-normal leading-normal text-[#ffffff]'
            style={{ marginLeft: `${icons.addLabelGap}px` }}
          >
            {addLabel}
          </Text>
        </View>
      </View>

      <View
        className='box-border flex flex-row flex-wrap'
        style={{
          marginTop: `${headerToListGap}px`,
          width: `${contentWidth}px`,
          gap: `${listItemGap}px`,
        }}
      >
        {visibleItems.map((item) => {
          const isGenerating = generatingItemIds.includes(item.id)
          const progress = generatingProgress[item.id] ?? 0

          return (
            <View
              key={item.id}
              className='relative box-border shrink-0 overflow-hidden'
              style={{
                width: `${listItemSize}px`,
                height: `${listItemSize}px`,
                borderRadius: '12px',
                backgroundColor: isGenerating ? listItemGeneratingBackground : undefined,
              }}
            >
              {isGenerating ? (
                <View className='box-border flex h-full w-full flex-col items-center justify-center'>
                  <Image
                    className='block'
                    style={{
                      width: `${listItemGeneratingAnimationSize}px`,
                      height: `${listItemGeneratingAnimationSize}px`,
                    }}
                    src={animationImage}
                    mode='aspectFit'
                  />
                  <Text
                    className='text-[11px] font-normal leading-normal'
                    style={{
                      marginTop: `${listItemGeneratingAnimationGap}px`,
                      color: listItemGeneratingTextColor,
                    }}
                  >
                    生成中... {progress}%
                  </Text>
                </View>
              ) : (
                <Image
                  className='block h-full w-full'
                  src={icons.itemCover}
                  mode='aspectFill'
                />
              )}
              <Text
                className='absolute text-[13px] font-medium leading-normal text-[#ffffff]'
                style={{
                  left: `${listItemNameLeft}px`,
                  bottom: `${listItemNameBottom}px`,
                }}
              >
                {item.name}
              </Text>
              {!isGenerating ? (
                <Image
                  className='absolute block'
                  style={{
                    top: `${listItemEditTop}px`,
                    right: `${listItemEditRight}px`,
                    width: `${listItemEditSize}px`,
                    height: `${listItemEditSize}px`,
                  }}
                  src={icons.edit}
                  mode='aspectFit'
                  onClick={() => onEdit(item)}
                />
              ) : null}
            </View>
          )
        })}
      </View>
    </View>
  )
}
