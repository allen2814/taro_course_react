import { Image, Text, View } from '@tarojs/components'

import { StarPointsLabel } from '@/components/StarPointsLabel/StarPointsLabel'
import {
  CREATE_STORY_STORYBOARD_STEP,
  formatStoryboardIndex,
  type StoryboardListItem,
} from '@/constants/createStoryStoryboard'

type CreateStoryStoryboardListProps = {
  items: StoryboardListItem[]
  isReorderMode?: boolean
  onEnterReorder?: () => void
  onSaveReorder?: () => void
  onEditor?: () => void
  onItemMore?: (item: StoryboardListItem) => void
  onMoveItem?: (item: StoryboardListItem, direction: 'up' | 'down') => void
  onRegenerate?: () => void
}

function HeaderActionButton({
  label,
  icon,
  variant,
  onClick,
}: {
  label: string
  icon: string
  variant: 'outline' | 'filled'
  onClick?: () => void
}) {
  const {
    headerActionPaddingY,
    headerActionPaddingX,
    headerActionGap,
    headerActionRadius,
    headerActionIconSize,
    reorderBorderColor,
    editorBackground,
  } = CREATE_STORY_STORYBOARD_STEP

  return (
    <View
      className='box-border flex flex-row items-center'
      style={{
        padding: `${headerActionPaddingY}px ${headerActionPaddingX}px`,
        gap: `${headerActionGap}px`,
        borderRadius: `${headerActionRadius}px`,
        border: variant === 'outline' ? `1px solid ${reorderBorderColor}` : undefined,
        backgroundColor: variant === 'filled' ? editorBackground : undefined,
      }}
      onClick={onClick}
    >
      <Image
        className='block shrink-0'
        style={{ width: `${headerActionIconSize}px`, height: `${headerActionIconSize}px` }}
        src={icon}
        mode='aspectFit'
      />
      <Text className='text-[13px] font-normal leading-normal text-[#f7f7f7]'>{label}</Text>
    </View>
  )
}

function StoryboardListCard({
  item,
  itemIndex,
  totalCount,
  isReorderMode,
  onMore,
  onMoveItem,
}: {
  item: StoryboardListItem
  itemIndex: number
  totalCount: number
  isReorderMode?: boolean
  onMore?: () => void
  onMoveItem?: (direction: 'up' | 'down') => void
}) {
  const {
    contentWidth,
    listItemPadding,
    listItemInnerGap,
    listItemRadius,
    listItemBackground,
    coverSize,
    coverRadius,
    coverBackground,
    coverPadding,
    coverIconSize,
    coverIconToLabelGap,
    coverPendingLabel,
    badgePaddingY,
    badgePaddingX,
    badgeRadius,
    badgeBackground,
    badgeOffset,
    titleToScriptGap,
    scriptWidth,
    scriptLineHeight,
    moreIconSize,
    moreIconInset,
    newBadgeWidth,
    newBadgeHeight,
    reorderControlSize,
    reorderControlGap,
    icons,
  } = CREATE_STORY_STORYBOARD_STEP

  const canMoveUp = itemIndex > 0
  const canMoveDown = itemIndex < totalCount - 1

  return (
    <View
      className='relative box-border flex w-full flex-row items-start'
      style={{
        width: `${contentWidth}px`,
        padding: `${listItemPadding}px`,
        gap: `${listItemInnerGap}px`,
        borderRadius: `${listItemRadius}px`,
        backgroundColor: listItemBackground,
      }}
    >
      {item.isNew ? (
        <Image
          className='absolute z-[1] block'
          style={{
            left: 0,
            top: 0,
            width: `${newBadgeWidth}px`,
            height: `${newBadgeHeight}px`,
          }}
          src={icons.newBadge}
          mode='aspectFit'
        />
      ) : null}

      <View
        className='relative box-border flex shrink-0 flex-col items-center justify-center'
        style={{
          width: `${coverSize}px`,
          height: `${coverSize}px`,
          padding: `${coverPadding}px`,
          borderRadius: `${coverRadius}px`,
          backgroundColor: coverBackground,
        }}
      >
        <View
          className='absolute box-border flex items-start'
          style={{
            left: `${badgeOffset}px`,
            top: `${badgeOffset}px`,
            padding: `${badgePaddingY}px ${badgePaddingX}px`,
            borderRadius: `${badgeRadius}px`,
            backgroundColor: badgeBackground,
          }}
        >
          <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>
            {formatStoryboardIndex(item.index)}
          </Text>
        </View>

        <Image
          className='block'
          style={{ width: `${coverIconSize}px`, height: `${coverIconSize}px` }}
          src={icons.coverPending}
          mode='aspectFit'
        />
        <Text
          className='text-[11px] font-normal leading-normal text-[#8d8c91]'
          style={{ marginTop: `${coverIconToLabelGap}px` }}
        >
          {coverPendingLabel}
        </Text>
      </View>

      <View className='box-border min-w-0 flex-1'>
        <Text className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'>
          {item.title}
        </Text>
        <Text
          className='overflow-hidden text-[11px] font-normal text-[#8d8c91]'
          style={{
            marginTop: `${titleToScriptGap}px`,
            width: `${scriptWidth}px`,
            lineHeight: `${scriptLineHeight}px`,
            maxHeight: `${scriptLineHeight * 3}px`,
          }}
        >
          {item.script}
        </Text>
      </View>

      {isReorderMode ? (
        <View
          className='box-border flex shrink-0 flex-col items-center justify-center'
          style={{ gap: `${reorderControlGap}px` }}
        >
          <View
            style={{
              width: `${reorderControlSize}px`,
              height: `${reorderControlSize}px`,
              opacity: canMoveUp ? 1 : 0.35,
            }}
            onClick={(event) => {
              event.stopPropagation()
              if (canMoveUp) {
                onMoveItem?.('up')
              }
            }}
          >
            <Image
              className='block'
              style={{ width: `${reorderControlSize}px`, height: `${reorderControlSize}px` }}
              src={icons.moveUp}
              mode='aspectFit'
            />
          </View>
          <View
            style={{
              width: `${reorderControlSize}px`,
              height: `${reorderControlSize}px`,
              opacity: canMoveDown ? 1 : 0.35,
            }}
            onClick={(event) => {
              event.stopPropagation()
              if (canMoveDown) {
                onMoveItem?.('down')
              }
            }}
          >
            <Image
              className='block'
              style={{ width: `${reorderControlSize}px`, height: `${reorderControlSize}px` }}
              src={icons.moveDown}
              mode='aspectFit'
            />
          </View>
        </View>
      ) : (
        <View
          className='absolute box-border flex items-center justify-center'
          style={{
            top: `${moreIconInset}px`,
            right: `${moreIconInset}px`,
            width: `${moreIconSize}px`,
            height: `${moreIconSize}px`,
          }}
          onClick={(event) => {
            event.stopPropagation()
            onMore?.()
          }}
        >
          <Image
            className='block'
            style={{ width: `${moreIconSize}px`, height: `${moreIconSize}px` }}
            src={icons.more}
            mode='aspectFit'
          />
        </View>
      )}
    </View>
  )
}

export function CreateStoryStoryboardList({
  items,
  isReorderMode = false,
  onEnterReorder,
  onSaveReorder,
  onEditor,
  onItemMore,
  onMoveItem,
  onRegenerate,
}: CreateStoryStoryboardListProps) {
  const {
    paddingX,
    listTopOffset,
    headerToListGap,
    listItemGap,
    contentWidth,
    regenerateButtonTopGap,
    regenerateButtonWidth,
    regenerateButtonHeight,
    regenerateButtonRadius,
    regenerateButtonBorderColor,
    regenerateContentGap,
    regeneratePoints,
    regenerateStarSize,
    regenerateLabel,
    icons,
  } = CREATE_STORY_STORYBOARD_STEP

  return (
    <View
      className='box-border w-full'
      style={{
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
        paddingTop: `${listTopOffset}px`,
        paddingBottom: `138px`,
      }}
    >
      <View className='box-border flex w-full flex-row items-center justify-between'>
        <Text className='text-[13px] font-normal leading-normal text-[#f7f7f7]'>
          共{items.length}个分镜
        </Text>
        <View
          className='box-border flex shrink-0 flex-row items-center'
          style={{ gap: `${CREATE_STORY_STORYBOARD_STEP.headerActionsGap}px` }}
        >
          <HeaderActionButton
            label={isReorderMode ? '保存并退出' : '调整顺序'}
            icon={isReorderMode ? icons.saveAndExit : icons.reorder}
            variant='outline'
            onClick={isReorderMode ? onSaveReorder : onEnterReorder}
          />
          <HeaderActionButton
            label='编辑器'
            icon={icons.editor}
            variant='filled'
            onClick={onEditor}
          />
        </View>
      </View>

      <View
        className='box-border flex w-full flex-col'
        style={{ marginTop: `${headerToListGap}px` }}
      >
        {items.map((item, index) => (
          <View
            key={item.id}
            style={index > 0 ? { marginTop: `${listItemGap}px` } : undefined}
          >
            <StoryboardListCard
              item={item}
              itemIndex={index}
              totalCount={items.length}
              isReorderMode={isReorderMode}
              onMore={() => onItemMore?.(item)}
              onMoveItem={(direction) => onMoveItem?.(item, direction)}
            />
          </View>
        ))}

        {!isReorderMode && items.length > 0 ? (
          <View
            className='box-border flex flex-row items-center justify-center border border-solid'
            style={{
              width: `${regenerateButtonWidth}px`,
              maxWidth: `${contentWidth}px`,
              height: `${regenerateButtonHeight}px`,
              marginTop: `${regenerateButtonTopGap}px`,
              borderRadius: `${regenerateButtonRadius}px`,
              borderColor: regenerateButtonBorderColor,
              gap: `${regenerateContentGap}px`,
            }}
            onClick={onRegenerate}
          >
            <Text className='text-[15px] font-medium leading-none text-[#f7f7f7]'>
              {regenerateLabel}
            </Text>
            <StarPointsLabel
              label={String(regeneratePoints)}
              starIcon={icons.star}
              starSize={regenerateStarSize}
              gap={regenerateContentGap}
              textClassName='text-[15px] font-medium leading-none text-[#f7f7f7]'
            />
          </View>
        ) : null}
      </View>
    </View>
  )
}
