import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useMemo, useState } from 'react'

import { HistoryRecordDeleteConfirmPopup } from '@/components/HistoryRecordDeleteConfirmPopup/HistoryRecordDeleteConfirmPopup'
import { HistoryRecordDownloadConfirmPopup } from '@/components/HistoryRecordDownloadConfirmPopup/HistoryRecordDownloadConfirmPopup'
import { HistoryRecordPreviewSheet } from '@/components/HistoryRecordPreviewSheet/HistoryRecordPreviewSheet'
import { RecordListEmpty } from '@/components/RecordListEmpty/RecordListEmpty'
import { RecordListFilterBar } from '@/components/RecordListFilterBar/RecordListFilterBar'
import { RECORD_LIST_PAGE } from '@/constants/recordListPage'
import {
  STORYBOARD_EDITOR_PAGE,
  type StoryboardHistoryBrowseFilterKey,
  type StoryboardHistoryRecordGroup,
  type StoryboardHistoryRecordItem,
} from '@/constants/storyboardEditor'
import {
  isWifiNetwork,
  saveHistoryRecordsToAlbum,
} from '@/utils/historyRecordMedia'

type StoryboardHistoryRecordSheetProps = {
  visible: boolean
  onClose: () => void
}

function filterHistoryGroups(
  groups: StoryboardHistoryRecordGroup[],
  filterId: StoryboardHistoryBrowseFilterKey,
) {
  if (filterId === 'all') {
    return groups
  }

  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.type === filterId),
    }))
    .filter((group) => group.items.length > 0)
}

function cloneHistoryGroups(groups: StoryboardHistoryRecordGroup[]) {
  return groups.map((group) => ({
    ...group,
    items: [...group.items],
  }))
}

function getHistoryItemsByIds(
  groups: StoryboardHistoryRecordGroup[],
  ids: string[],
) {
  const idSet = new Set(ids)
  return groups.flatMap((group) => group.items.filter((item) => idSet.has(item.id)))
}

function HistoryRecordGridItem({
  item,
  managing,
  selected,
  onToggleSelect,
  onPreview,
}: {
  item: StoryboardHistoryRecordItem
  managing: boolean
  selected: boolean
  onToggleSelect: () => void
  onPreview: (item: StoryboardHistoryRecordItem) => void
}) {
  const sheet = STORYBOARD_EDITOR_PAGE.historyRecordSheet

  const handleClick = () => {
    if (managing) {
      onToggleSelect()
      return
    }
    onPreview(item)
  }

  return (
    <View
      className='relative box-border overflow-hidden'
      style={{
        width: `${sheet.itemSize}px`,
        height: `${sheet.itemSize}px`,
        borderRadius: `${sheet.itemRadius}px`,
      }}
      onClick={handleClick}
    >
      <Image
        className='block h-full w-full'
        src={item.cover}
        mode='aspectFill'
        style={{ borderRadius: `${sheet.itemRadius}px` }}
      />

      {item.type === 'video' && item.duration ? (
        <Text
          className='absolute text-[11px] font-normal leading-normal text-[#f7f7f7]'
          style={{
            right: `${sheet.durationInset}px`,
            bottom: `${sheet.durationInset}px`,
          }}
        >
          {item.duration}
        </Text>
      ) : null}

      {managing ? (
        <View
          className='absolute box-border flex items-center justify-center'
          style={{
            top: `${sheet.selectionCheckboxInset}px`,
            right: `${sheet.selectionCheckboxInset}px`,
            width: `${sheet.selectionCheckboxSize}px`,
            height: `${sheet.selectionCheckboxSize}px`,
          }}
          onClick={(event) => {
            event.stopPropagation()
            onToggleSelect()
          }}
        >
          <Image
            className='block'
            style={{
              width: `${sheet.selectionCheckboxSize}px`,
              height: `${sheet.selectionCheckboxSize}px`,
            }}
            src={selected ? sheet.checkboxChecked : sheet.checkboxUnchecked}
            mode='aspectFit'
          />
        </View>
      ) : null}
    </View>
  )
}

export function StoryboardHistoryRecordSheet({
  visible,
  onClose,
}: StoryboardHistoryRecordSheetProps) {
  const sheet = STORYBOARD_EDITOR_PAGE.historyRecordSheet
  const { filterToTipGap, tipWidth } = RECORD_LIST_PAGE
  const [groups, setGroups] = useState<StoryboardHistoryRecordGroup[]>(() =>
    cloneHistoryGroups(sheet.mockGroups),
  )
  const [activeFilterId, setActiveFilterId] = useState<StoryboardHistoryBrowseFilterKey>('all')
  const [managing, setManaging] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [downloadConfirmVisible, setDownloadConfirmVisible] = useState(false)
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false)
  const [previewItem, setPreviewItem] = useState<StoryboardHistoryRecordItem | null>(null)

  useEffect(() => {
    if (!visible) {
      setManaging(false)
      setSelectedIds([])
      setActiveFilterId('all')
      setDownloadConfirmVisible(false)
      setDeleteConfirmVisible(false)
      setPreviewItem(null)
      return
    }

    setGroups(cloneHistoryGroups(sheet.mockGroups))
  }, [visible, sheet.mockGroups])

  const filteredGroups = useMemo(
    () => filterHistoryGroups(groups, activeFilterId),
    [activeFilterId, groups],
  )

  const isEmpty = filteredGroups.length === 0

  if (!visible) {
    return null
  }

  const handleClose = () => {
    setManaging(false)
    setSelectedIds([])
    onClose()
  }

  const handleManageToggle = () => {
    setManaging((prev) => {
      if (prev) {
        setSelectedIds([])
      }
      return !prev
    })
  }

  const handleToggleSelect = (itemId: string) => {
    setSelectedIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId],
    )
  }

  const proceedDownload = async () => {
    const items = getHistoryItemsByIds(groups, selectedIds)
    if (items.length === 0) {
      return
    }

    try {
      const saved = await saveHistoryRecordsToAlbum(items)
      if (saved) {
        void Taro.showToast({ title: '已保存到相册', icon: 'success' })
        setSelectedIds([])
      }
    } catch {
      void Taro.showToast({ title: '保存失败', icon: 'none' })
    }
  }

  const handleDownload = async () => {
    if (selectedIds.length === 0) {
      void Taro.showToast({ title: '请选择素材', icon: 'none' })
      return
    }

    const onWifi = await isWifiNetwork()
    if (!onWifi) {
      setDownloadConfirmVisible(true)
      return
    }

    await proceedDownload()
  }

  const handleDownloadConfirm = () => {
    setDownloadConfirmVisible(false)
    void proceedDownload()
  }

  const handleDelete = () => {
    if (selectedIds.length === 0) {
      void Taro.showToast({ title: '请选择素材', icon: 'none' })
      return
    }
    setDeleteConfirmVisible(true)
  }

  const handleDeleteConfirm = () => {
    const selectedSet = new Set(selectedIds)
    setGroups((prev) =>
      prev
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => !selectedSet.has(item.id)),
        }))
        .filter((group) => group.items.length > 0),
    )
    setSelectedIds([])
    setDeleteConfirmVisible(false)
    void Taro.showToast({ title: '已删除', icon: 'none' })
  }

  const scrollBottomPadding = managing
    ? sheet.manageBarHeight + filterToTipGap
    : filterToTipGap

  return (
    <View className='fixed inset-0 z-[10002] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={handleClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        catchMove
      >
        <View
          className='relative box-border flex w-full flex-col overflow-hidden'
          style={{
            height: `${sheet.height}px`,
            paddingTop: `${sheet.paddingTop}px`,
            paddingLeft: `${sheet.paddingX}px`,
            paddingRight: `${sheet.paddingX}px`,
            borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
            borderTopRightRadius: `${sheet.borderRadiusTop}px`,
            backgroundColor: sheet.background,
          }}
        >
          <View className='relative box-border w-full shrink-0'>
            <Text className='block w-full text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
              {sheet.title}
            </Text>
            <Text
              className='absolute right-0 top-1/2 -translate-y-1/2 text-[13px] font-normal leading-normal text-[#f7f7f7]'
              onClick={handleManageToggle}
            >
              {managing ? '取消' : '管理'}
            </Text>
          </View>

          <View
            className='box-border w-full shrink-0'
            style={{ marginTop: `${sheet.titleToContentGap}px` }}
          >
            <RecordListFilterBar
              filters={sheet.filters}
              activeFilterId={activeFilterId}
              showManage={false}
              onFilterChange={(filterId) => setActiveFilterId(filterId as StoryboardHistoryBrowseFilterKey)}
            />
            <Text
              className='block text-[11px] font-normal leading-normal text-[#8d8c91]'
              style={{ width: `${tipWidth}px`, marginTop: `${filterToTipGap}px` }}
            >
              {sheet.tipText}
            </Text>
          </View>

          <ScrollView
            scrollY
            enhanced
            showScrollbar={false}
            className='box-border min-h-0 w-full flex-1'
            style={{ marginTop: `${filterToTipGap}px` }}
          >
            <View
              className={`box-border w-full ${isEmpty ? 'flex min-h-full flex-col items-center justify-center' : ''}`}
              style={{ paddingBottom: `${scrollBottomPadding}px` }}
            >
              {isEmpty ? (
                <RecordListEmpty title={sheet.emptyTitle} subtitle={sheet.emptySubtitle} />
              ) : (
                filteredGroups.map((group, groupIndex) => (
                  <View
                    key={group.label}
                    style={groupIndex > 0 ? { marginTop: `${sheet.groupGap}px` } : undefined}
                  >
                    <Text className='self-stretch text-[15px] font-medium leading-normal text-[#f7f7f7]'>
                      {group.label}
                    </Text>
                    <View
                      className='box-border flex w-full flex-row flex-wrap'
                      style={{
                        marginTop: `${sheet.groupTitleToItemsGap}px`,
                        gap: `${sheet.itemGap}px`,
                      }}
                    >
                      {group.items.map((item) => (
                        <HistoryRecordGridItem
                          key={item.id}
                          item={item}
                          managing={managing}
                          selected={selectedIds.includes(item.id)}
                          onToggleSelect={() => handleToggleSelect(item.id)}
                          onPreview={setPreviewItem}
                        />
                      ))}
                    </View>
                  </View>
                ))
              )}
            </View>
          </ScrollView>

          {managing ? (
            <View
              className='absolute bottom-0 left-1/2 box-border flex -translate-x-1/2 flex-row items-center justify-between'
              style={{
                width: `${sheet.manageBarWidth}px`,
                height: `${sheet.manageBarHeight}px`,
                paddingTop: `${sheet.manageBarPaddingTop}px`,
                paddingLeft: `${sheet.manageBarPaddingX}px`,
                paddingRight: `${sheet.manageBarPaddingX}px`,
                paddingBottom: `${sheet.manageBarPaddingBottom}px`,
                backgroundColor: sheet.manageBarBackground,
              }}
            >
              <View
                className='box-border flex items-center justify-center'
                style={{
                  width: `${sheet.manageActionSize}px`,
                  height: `${sheet.manageActionSize}px`,
                }}
                onClick={handleDownload}
              >
                <Image
                  className='block'
                  style={{
                    width: `${sheet.manageActionSize}px`,
                    height: `${sheet.manageActionSize}px`,
                  }}
                  src={sheet.icons.download}
                  mode='aspectFit'
                />
              </View>
              <View
                className='box-border flex items-center justify-center'
                style={{
                  width: `${sheet.manageActionSize}px`,
                  height: `${sheet.manageActionSize}px`,
                }}
                onClick={handleDelete}
              >
                <Image
                  className='block'
                  style={{
                    width: `${sheet.manageActionSize}px`,
                    height: `${sheet.manageActionSize}px`,
                  }}
                  src={sheet.icons.delete}
                  mode='aspectFit'
                />
              </View>
            </View>
          ) : null}
        </View>
      </View>

      <HistoryRecordDownloadConfirmPopup
        visible={downloadConfirmVisible}
        onClose={() => setDownloadConfirmVisible(false)}
        onConfirm={handleDownloadConfirm}
      />

      <HistoryRecordDeleteConfirmPopup
        visible={deleteConfirmVisible}
        count={selectedIds.length}
        onClose={() => setDeleteConfirmVisible(false)}
        onConfirm={handleDeleteConfirm}
      />

      <HistoryRecordPreviewSheet
        visible={Boolean(previewItem)}
        item={previewItem}
        onClose={() => setPreviewItem(null)}
      />
    </View>
  )
}
