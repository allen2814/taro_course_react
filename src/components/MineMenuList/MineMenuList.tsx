import { Image, Text, View } from '@tarojs/components'

import { MINE_MENU_LIST } from '@/constants/mineProfile'

export function MineMenuList() {
  const {
    width,
    height,
    background,
    paddingX,
    paddingY,
    dividerWidth,
    dividerColor,
    itemDividerGap,
    iconSize,
    iconTextGap,
    chevronIcon,
    chevronSize,
    items,
  } = MINE_MENU_LIST

  return (
    <View
      className='box-border flex flex-col rounded-[12px]'
      style={{
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: background,
        padding: `${paddingY}px ${paddingX}px`,
      }}
    >
      {items.map((item, index) => (
        <View key={item.id} className='box-border w-full'>
          {index > 0 ? (
            <View
              className='box-border w-full border-t border-solid'
              style={{
                width: `${dividerWidth}px`,
                borderTopColor: dividerColor,
                marginTop: `${itemDividerGap}px`,
                marginBottom: `${itemDividerGap}px`,
              }}
            />
          ) : null}
          <View className='box-border flex w-full flex-row items-center justify-between'>
            <View className='box-border flex min-w-0 flex-1 flex-row items-center'>
              <Image
                className='block shrink-0'
                style={{ width: `${iconSize}px`, height: `${iconSize}px` }}
                src={item.icon}
                mode='aspectFit'
              />
              <Text
                className='text-[13px] font-normal leading-normal text-[#f7f7f7]'
                style={{ marginLeft: `${iconTextGap}px` }}
              >
                {item.label}
              </Text>
            </View>
            <Image
              className='block shrink-0'
              style={{ width: `${chevronSize}px`, height: `${chevronSize}px` }}
              src={chevronIcon}
              mode='aspectFit'
            />
          </View>
        </View>
      ))}
    </View>
  )
}
