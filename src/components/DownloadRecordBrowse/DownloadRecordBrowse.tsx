import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { HistoryRecordDeleteConfirmPopup } from '@/components/HistoryRecordDeleteConfirmPopup/HistoryRecordDeleteConfirmPopup'
import { HistoryRecordDownloadConfirmPopup } from '@/components/HistoryRecordDownloadConfirmPopup/HistoryRecordDownloadConfirmPopup'
import { RecordListEmpty } from '@/components/RecordListEmpty/RecordListEmpty'
import { RecordListFilterBar } from '@/components/RecordListFilterBar/RecordListFilterBar'
import {
  buildDownloadRecordFilters,
  DOWNLOAD_RECORD_BROWSE,
  filterDownloadRecordItems,
  groupDownloadRecordItems,
  type DownloadRecordFilterKey,
  type DownloadRecordItem,
} from '@/constants/downloadRecordBrowse'
import { RECORD_LIST_PAGE } from '@/constants/recordListPage'
import { isWifiNetwork } from '@/utils/historyRecordMedia'

function DownloadRecordListItem({
  item,
  managing,
  selected,
  onToggleSelect,
  onRetry,
  onLongPress,
}: {
  item: DownloadRecordItem
  managing: boolean
  selected: boolean
  onToggleSelect: () => void
  onRetry: (itemId: string) => void
  onLongPress: (itemId: string) => void
}) {
  const browse = DOWNLOAD_RECORD_BROWSE
  const isFailed = item.status === 'failed'
  const isInProgress = item.status === 'inProgress'
  const progress = item.progress ?? 0
  const progressFillWidth = (browse.progressTrackWidth * progress) / 100

  const handleClick = () => {
    if (managing) {
      onToggleSelect()
    }
  }

  return (
    <View
      className='box-border overflow-hidden'
      style={{
        width: `${browse.itemWidth}px`,
        maxWidth: '100%',
        minHeight: `${browse.itemHeight}px`,
        padding: `${browse.itemPadding}px`,
        borderRadius: `${browse.itemRadius}px`,
        backgroundColor: browse.itemBackground,
        border:
          managing && selected
            ? `${browse.itemSelectedBorderWidth}px solid ${browse.itemSelectedBorderColor}`
            : `${browse.itemSelectedBorderWidth}px solid transparent`,
      }}
      onClick={handleClick}
      onLongPress={() => onLongPress(item.id)}
    >
      <View className='box-border flex w-full flex-row items-start'>
        {managing ? (
          <View
            className='box-border flex shrink-0 items-center justify-center'
            style={{
              width: `${browse.manageCheckboxSize}px`,
              height: `${browse.manageCheckboxSize}px`,
              marginRight: `${browse.manageCheckboxGap}px`,
              marginTop: `${(browse.coverSize - browse.manageCheckboxSize) / 2}px`,
            }}
            onClick={(event) => {
              event.stopPropagation()
              onToggleSelect()
            }}
          >
            <Image
              className='block'
              style={{
                width: `${browse.manageCheckboxSize}px`,
                height: `${browse.manageCheckboxSize}px`,
              }}
              src={selected ? browse.checkboxChecked : browse.checkboxUnchecked}
              mode='aspectFit'
            />
          </View>
        ) : null}

        <View
          className='relative box-border shrink-0 overflow-hidden'
          style={{
            width: `${browse.coverSize}px`,
            height: `${browse.coverSize}px`,
            borderRadius: `${browse.coverRadius}px`,
            backgroundColor: browse.coverFallbackBackground,
          }}
        >
          <Image
            className='block h-full w-full'
            src={item.cover}
            mode='aspectFill'
            style={{ borderRadius: `${browse.coverRadius}px` }}
          />

          {isFailed ? (
            <View className='absolute inset-0 flex items-center justify-center'>
              <Image
                className='block'
                style={{
                  width: `${browse.failedIconSize}px`,
                  height: `${browse.failedIconSize}px`,
                }}
                src={browse.icons.failed}
                mode='aspectFit'
              />
            </View>
          ) : null}
        </View>

        <View
          className='box-border min-w-0 flex-1'
          style={{ marginLeft: `${browse.coverToContentGap}px` }}
        >
          <Text className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'>
            {item.fileName}
          </Text>

          {item.status === 'completed' ? (
            <Text
              className='block text-[13px] font-normal leading-normal text-[#8d8c91]'
              style={{ marginTop: `${browse.titleToMetaGap}px` }}
            >
              {`${item.sizeLabel}·${browse.completedMetaSuffix}`}
            </Text>
          ) : null}

          {isFailed ? (
            <>
              <Text
                className='block text-[13px] font-normal leading-normal text-[#eb5431]'
                style={{ marginTop: `${browse.titleToMetaGap}px` }}
              >
                {`下载失败: ${item.errorMessage ?? '下载意外中断'}`}
              </Text>
              <Image
                className='block'
                style={{
                  width: `${browse.retryButtonSize}px`,
                  height: `${browse.retryButtonSize}px`,
                  marginTop: `${browse.metaToRetryGap}px`,
                }}
                src={browse.icons.retry}
                mode='aspectFit'
                onClick={(event) => {
                  event.stopPropagation()
                  onRetry(item.id)
                }}
              />
            </>
          ) : null}

          {isInProgress ? (
            <>
              <Text
                className='block text-[13px] font-normal leading-normal text-[#8d8c91]'
                style={{ marginTop: `${browse.titleToMetaGap}px` }}
              >
                {`${item.downloadedSizeLabel ?? item.sizeLabel}·${browse.inProgressMetaSuffix}`}
              </Text>
              <View
                className='box-border flex w-full flex-row items-center'
                style={{ marginTop: `${browse.metaToProgressGap}px` }}
              >
                <View
                  className='relative box-border overflow-hidden'
                  style={{
                    width: `${browse.progressTrackWidth}px`,
                    height: `${browse.progressTrackHeight}px`,
                    borderRadius: `${browse.progressTrackRadius}px`,
                    backgroundColor: browse.progressTrackBackground,
                  }}
                >
                  <View
                    className='absolute left-0 top-0 h-full'
                    style={{
                      width: `${progressFillWidth}px`,
                      borderRadius: `${browse.progressTrackRadius}px`,
                      backgroundColor: browse.progressFillBackground,
                    }}
                  />
                </View>
                <Text
                  className='shrink-0 text-[11px] font-normal leading-normal text-[#f7f7f7]'
                  style={{ marginLeft: `${browse.progressToPercentGap}px` }}
                >
                  {`${progress}%`}
                </Text>
              </View>
            </>
          ) : null}
        </View>
      </View>
    </View>
  )
}

export function DownloadRecordBrowse() {
  const browse = DOWNLOAD_RECORD_BROWSE
  const { filterToTipGap, tipWidth } = RECORD_LIST_PAGE
  const [items, setItems] = useState<DownloadRecordItem[]>(() => [...browse.mockItems])
  const [activeFilterId, setActiveFilterId] = useState<DownloadRecordFilterKey>('all')
  const [managing, setManaging] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false)
  const [downloadConfirmVisible, setDownloadConfirmVisible] = useState(false)
  const [retryItemId, setRetryItemId] = useState<string | null>(null)

  const filters = useMemo(() => buildDownloadRecordFilters(items), [items])

  const filteredGroups = useMemo(() => {
    const filteredItems = filterDownloadRecordItems(items, activeFilterId)
    return groupDownloadRecordItems(filteredItems)
  }, [activeFilterId, items])

  const isEmpty = filteredGroups.length === 0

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

  const proceedRetry = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              status: 'inProgress' as const,
              progress: 0,
              downloadedSizeLabel: '0KB',
              errorMessage: undefined,
            }
          : item,
      ),
    )
    void Taro.showToast({ title: '开始重新下载', icon: 'none' })
  }

  const handleRetry = async (itemId: string) => {
    const onWifi = await isWifiNetwork()
    if (!onWifi) {
      setRetryItemId(itemId)
      setDownloadConfirmVisible(true)
      return
    }

    proceedRetry(itemId)
  }

  const handleRetryConfirm = () => {
    if (retryItemId) {
      proceedRetry(retryItemId)
    }
    setRetryItemId(null)
    setDownloadConfirmVisible(false)
  }

  const handleDelete = () => {
    if (selectedIds.length === 0) {
      void Taro.showToast({ title: '请选择记录', icon: 'none' })
      return
    }
    setDeleteConfirmVisible(true)
  }

  const handleDeleteConfirm = () => {
    const selectedSet = new Set(selectedIds)
    setItems((prev) => prev.filter((item) => !selectedSet.has(item.id)))
    setSelectedIds([])
    setDeleteConfirmVisible(false)
    void Taro.showToast({ title: '已删除', icon: 'none' })
  }

  const handleLongPressDelete = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId))
    setSelectedIds((prev) => prev.filter((id) => id !== itemId))
    void Taro.showToast({ title: '已清理', icon: 'none' })
  }

  const scrollBottomPadding = managing
    ? browse.manageBarHeight + filterToTipGap
    : filterToTipGap

  const manageBar = managing ? (
    <View
      className='fixed bottom-0 left-1/2 z-10 box-border flex -translate-x-1/2 flex-row items-center justify-center'
      style={{
        width: `${browse.manageBarWidth}px`,
        height: `${browse.manageBarHeight}px`,
        paddingTop: `${browse.manageBarPaddingTop}px`,
        paddingLeft: `${browse.manageBarPaddingX}px`,
        paddingRight: `${browse.manageBarPaddingX}px`,
        paddingBottom: `${browse.manageBarPaddingBottom}px`,
        backgroundColor: browse.manageBarBackground,
      }}
    >
      <View
        className='box-border flex items-center justify-center'
        style={{
          width: `${browse.manageActionSize}px`,
          height: `${browse.manageActionSize}px`,
        }}
        onClick={handleDelete}
      >
        <Image
          className='block'
          style={{
            width: `${browse.manageActionSize}px`,
            height: `${browse.manageActionSize}px`,
          }}
          src={browse.icons.delete}
          mode='aspectFit'
        />
      </View>
    </View>
  ) : null

  return (
    <>
      <View
        className='relative box-border flex min-h-0 flex-1 flex-col overflow-hidden'
        style={{
          paddingLeft: `${browse.paddingX}px`,
          paddingRight: `${browse.paddingX}px`,
        }}
      >
        <View className='box-border w-full shrink-0'>
          <RecordListFilterBar
            filters={filters}
            activeFilterId={activeFilterId}
            showManage
            manageLabel={managing ? '取消' : '管理'}
            onFilterChange={(filterId) => setActiveFilterId(filterId as DownloadRecordFilterKey)}
            onManageClick={handleManageToggle}
          />
          <Text
            className='block text-[11px] font-normal leading-normal text-[#8d8c91]'
            style={{ width: `${tipWidth}px`, marginTop: `${filterToTipGap}px` }}
          >
            {browse.page.tipText}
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
              <RecordListEmpty
                title={browse.page.emptyTitle}
                subtitle={browse.page.emptySubtitle}
              />
            ) : (
              filteredGroups.map((group, groupIndex) => (
                <View
                  key={group.label}
                  style={groupIndex > 0 ? { marginTop: `${browse.groupGap}px` } : undefined}
                >
                  <Text className='self-stretch text-[15px] font-medium leading-normal text-[#f7f7f7]'>
                    {group.label}
                  </Text>
                  <View
                    className='box-border flex w-full flex-col'
                    style={{
                      marginTop: `${browse.groupTitleToItemsGap}px`,
                      gap: `${browse.itemGap}px`,
                    }}
                  >
                    {group.items.map((item) => (
                      <DownloadRecordListItem
                        key={item.id}
                        item={item}
                        managing={managing}
                        selected={selectedIds.includes(item.id)}
                        onToggleSelect={() => handleToggleSelect(item.id)}
                        onRetry={handleRetry}
                        onLongPress={handleLongPressDelete}
                      />
                    ))}
                  </View>
                </View>
              ))
            )}
          </View>
        </ScrollView>
      </View>

      {manageBar}

      <HistoryRecordDownloadConfirmPopup
        visible={downloadConfirmVisible}
        onClose={() => {
          setDownloadConfirmVisible(false)
          setRetryItemId(null)
        }}
        onConfirm={handleRetryConfirm}
      />

      <HistoryRecordDeleteConfirmPopup
        visible={deleteConfirmVisible}
        count={selectedIds.length}
        title={browse.deleteConfirm.title}
        description={browse.deleteConfirm.description}
        onClose={() => setDeleteConfirmVisible(false)}
        onConfirm={handleDeleteConfirm}
      />
    </>
  )
}
