import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import {
  ART_STYLE_OPTIONS,
  CREATE_STORY_PAGE,
  getArtStyleGridItemSize,
  type ArtStyleOption,
} from '@/constants/createStory'
import { CUSTOM_ART_STYLE_PAGE } from '@/constants/customArtStyle'

type SelectArtStylePopupProps = {
  visible: boolean
  selectedId: string
  locked: boolean
  zIndex?: number
  onClose: () => void
  onSelect: (style: ArtStyleOption) => void
}

type ArtStyleGridItem =
  | { type: 'custom' }
  | { type: 'style'; style: ArtStyleOption }

function chunkArtStyleGridItems(items: ArtStyleGridItem[], columns: number) {
  const rows: ArtStyleGridItem[][] = []

  for (let index = 0; index < items.length; index += columns) {
    rows.push(items.slice(index, index + columns))
  }

  return rows
}

function ArtStyleNotice() {
  const grayClass = 'text-[13px] font-normal leading-normal text-[#d0d0d0] opacity-90'

  return (
    <View className='box-border w-full'>
      <Text className={grayClass}>真人图片需特殊处理，所以：</Text>
      <Text className={`${grayClass} mt-[4px] block`}>
        ·仅选中
        <Text className='text-[#6366f1]'>【真人写实】</Text>
        风格，才能正常生成真人类视频。
      </Text>
      <Text className={`${grayClass} mt-[4px] block`}>
        ·选中
        <Text className='text-[#5f62df]'>【真人写实】</Text>
        风格并生成图后，短片美术风格将被锁定，
        <Text className='text-[#ff5730]'>无法修改</Text>
      </Text>
    </View>
  )
}

function CustomStyleItem({
  popup,
  itemSize,
}: {
  popup: (typeof CREATE_STORY_PAGE)['artStylePopup']
  itemSize: number
}) {
  const handleClick = () => {
    void Taro.navigateTo({ url: CUSTOM_ART_STYLE_PAGE.path })
  }

  return (
    <View
      className='box-border flex shrink-0 flex-col items-center'
      style={{
        width: `${itemSize}px`,
        height: `${itemSize}px`,
        borderRadius: `${popup.itemRadius}px`,
        border: `2px solid ${popup.itemBorderDefault}`,
        backgroundColor: popup.customItemBackground,
      }}
      onClick={handleClick}
    >
      <Image
        className='block shrink-0'
        style={{
          width: `${popup.addIconSize}px`,
          height: `${popup.addIconSize}px`,
          marginTop: `${popup.customIconTop}px`,
        }}
        src={popup.addIcon}
        mode='aspectFit'
      />
      <Text
        className='text-[13px] font-medium leading-normal text-[#ffffff]'
        style={{ marginTop: `${popup.customIconToLabelGap}px` }}
      >
        自定义风格
      </Text>
    </View>
  )
}

function ArtStyleItem({
  style,
  selected,
  popup,
  itemSize,
  onSelect,
}: {
  style: ArtStyleOption
  selected: boolean
  popup: (typeof CREATE_STORY_PAGE)['artStylePopup']
  itemSize: number
  onSelect: (style: ArtStyleOption) => void
}) {
  return (
    <View
      className='relative box-border shrink-0 overflow-hidden'
      style={{
        width: `${itemSize}px`,
        height: `${itemSize}px`,
        borderRadius: `${popup.itemRadius}px`,
        border: `2px solid ${selected ? popup.itemBorderSelected : popup.itemBorderDefault}`,
        boxShadow: selected ? popup.itemSelectedShadow : undefined,
      }}
      onClick={() => onSelect(style)}
    >
      <Image
        className='absolute inset-0 block h-full w-full'
        src={style.cover}
        mode='aspectFill'
      />
      <View
        className='pointer-events-none absolute inset-0'
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0) 68.98%, rgba(0,0,0,0.8) 100%)',
        }}
      />
      <Text className='absolute bottom-[8px] left-0 right-0 text-center text-[13px] font-medium leading-normal text-[#ffffff]'>
        {style.label}
      </Text>
    </View>
  )
}

function ArtStyleGridCell({
  item,
  popup,
  itemSize,
  selectedId,
  onSelect,
}: {
  item: ArtStyleGridItem
  popup: (typeof CREATE_STORY_PAGE)['artStylePopup']
  itemSize: number
  selectedId: string
  onSelect: (style: ArtStyleOption) => void
}) {
  if (item.type === 'custom') {
    return <CustomStyleItem popup={popup} itemSize={itemSize} />
  }

  return (
    <ArtStyleItem
      style={item.style}
      selected={selectedId === item.style.id}
      popup={popup}
      itemSize={itemSize}
      onSelect={onSelect}
    />
  )
}

export function SelectArtStylePopup({
  visible,
  selectedId,
  locked,
  zIndex = 9999,
  onClose,
  onSelect,
}: SelectArtStylePopupProps) {
  const popup = CREATE_STORY_PAGE.artStylePopup
  const itemSize = getArtStyleGridItemSize()
  const gridItems: ArtStyleGridItem[] = [
    { type: 'custom' },
    ...ART_STYLE_OPTIONS.map((style) => ({ type: 'style' as const, style })),
  ]
  const gridRows = chunkArtStyleGridItems(gridItems, popup.listColumns)
  const listScrollHeight =
    popup.height -
    popup.paddingTop -
    popup.paddingBottom -
    popup.titleToNoticeGap -
    popup.noticeHeight -
    popup.noticeToListGap -
    24

  if (!visible) return null

  const handleSelect = (style: ArtStyleOption) => {
    if (locked) {
      void Taro.showToast({ title: '美术风格已锁定，无法修改', icon: 'none' })
      return
    }
    onSelect(style)
    onClose()
  }

  return (
    <View className='fixed inset-0 box-border' style={{ zIndex }}>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col overflow-hidden'
        style={{
          height: `${popup.height}px`,
          backgroundColor: popup.background,
          paddingTop: `${popup.paddingTop}px`,
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
          paddingBottom: `${popup.paddingBottom}px`,
          borderTopLeftRadius: `${popup.borderRadiusTop}px`,
          borderTopRightRadius: `${popup.borderRadiusTop}px`,
        }}
        catchMove
      >
        <Text className='block w-full shrink-0 text-left text-[17px] font-bold leading-normal text-[#f7f7f7] opacity-90'>
          选择美术风格
        </Text>

        <View
          className='box-border shrink-0'
          style={{
            width: `${CREATE_STORY_PAGE.contentWidth}px`,
            minHeight: `${popup.noticeHeight}px`,
            marginTop: `${popup.titleToNoticeGap}px`,
            borderRadius: `${popup.noticeRadius}px`,
            backgroundColor: CREATE_STORY_PAGE.fieldBackground,
            overflow: 'hidden',
          }}
        >
          <View
            className='box-border w-full'
            style={{
              paddingTop: `${popup.noticePaddingY}px`,
              paddingBottom: `${popup.noticePaddingY}px`,
              paddingLeft: `${popup.noticePaddingX}px`,
              paddingRight: `${popup.noticePaddingX}px`,
              boxSizing: 'border-box',
            }}
          >
            <ArtStyleNotice />
          </View>
        </View>

        <ScrollView
          scrollY
          enhanced
          showScrollbar={false}
          className='box-border min-h-0 w-full shrink-0 pb-12'
          style={{
            marginTop: `${popup.noticeToListGap}px`,
            height: `${listScrollHeight}px`,
          }}
        >
          <View
            className='box-border w-full'
            style={{ width: `${CREATE_STORY_PAGE.contentWidth}px` }}
          >
            {gridRows.map((row, rowIndex) => (
              <View
                key={`art-style-row-${rowIndex}`}
                className='box-border flex w-full flex-row'
                style={{
                  marginTop: rowIndex > 0 ? `${popup.itemGap}px` : undefined,
                }}
              >
                {row.map((item, columnIndex) => (
                  <View
                    key={item.type === 'custom' ? 'custom' : item.style.id}
                    className='box-border shrink-0'
                    style={{
                      marginLeft: columnIndex > 0 ? `${popup.itemGap}px` : undefined,
                    }}
                  >
                    <ArtStyleGridCell
                      item={item}
                      popup={popup}
                      itemSize={itemSize}
                      selectedId={selectedId}
                      onSelect={handleSelect}
                    />
                  </View>
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  )
}
