import { ScrollView, Text, View } from '@tarojs/components'
import { useState } from 'react'

import { RecordListEmpty } from '@/components/RecordListEmpty/RecordListEmpty'
import { RecordListFilterBar } from '@/components/RecordListFilterBar/RecordListFilterBar'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { RECORD_LIST_PAGE, type RecordListFilterOption } from '@/constants/recordListPage'

type RecordListPageProps = {
  title: string
  filters: readonly RecordListFilterOption[]
  activeFilterId: string
  tipText: string
  emptyTitle: string
  emptySubtitle: string
  items?: unknown[]
  onFilterChange: (filterId: string) => void
  onManageClick?: () => void
}

export function RecordListPage({
  title,
  filters,
  activeFilterId,
  tipText,
  emptyTitle,
  emptySubtitle,
  items = [],
  onFilterChange,
  onManageClick,
}: RecordListPageProps) {
  const [managing, setManaging] = useState(false)
  const { background, paddingX, headerToFilterGap, filterToTipGap, tipWidth } = RECORD_LIST_PAGE
  const isEmpty = items.length === 0

  const handleManageClick = () => {
    setManaging((prev) => !prev)
    onManageClick?.()
  }

  return (
    <SecondaryPageLayout
      title={title}
      backgroundColor={background}
      headerToContentGap={headerToFilterGap}
    >
      <View className='box-border flex h-[calc(100vh-120px)] w-full flex-col'>
        <View
          className='box-border w-full shrink-0'
          style={{ paddingLeft: `${paddingX}px`, paddingRight: `${paddingX}px` }}
        >
          <RecordListFilterBar
            filters={filters}
            activeFilterId={activeFilterId}
            manageLabel={managing ? '取消' : '管理'}
            onFilterChange={onFilterChange}
            onManageClick={handleManageClick}
          />
          <Text
            className='block text-[11px] font-normal leading-normal text-[#8d8c91]'
            style={{ width: `${tipWidth}px`, marginTop: `${filterToTipGap}px` }}
          >
            {tipText}
          </Text>
        </View>

        <ScrollView scrollY className='box-border w-full flex-1' style={{ minHeight: 0 }}>
          <View
            className={`box-border w-full px-[16px] pb-[32px] ${isEmpty ? 'flex min-h-[420px] flex-col items-center justify-center' : ''}`}
          >
            {isEmpty ? <RecordListEmpty title={emptyTitle} subtitle={emptySubtitle} /> : null}
          </View>
        </ScrollView>
      </View>
    </SecondaryPageLayout>
  )
}
