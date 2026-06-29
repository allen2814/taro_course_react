import { ScrollView, Text, View } from '@tarojs/components'
import { useState } from 'react'

import { RecordListEmpty } from '@/components/RecordListEmpty/RecordListEmpty'
import { RecordListFilterBar } from '@/components/RecordListFilterBar/RecordListFilterBar'
import { RECORD_LIST_PAGE } from '@/constants/recordListPage'
import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'

type StoryboardHistoryRecordPickerSheetProps = {
  visible: boolean
  onClose: () => void
  onConfirm?: () => void
}

export function StoryboardHistoryRecordPickerSheet({
  visible,
  onClose,
  onConfirm,
}: StoryboardHistoryRecordPickerSheetProps) {
  const sheet = STORYBOARD_EDITOR_PAGE.historyRecordPickerSheet
  const { filterToTipGap, tipWidth } = RECORD_LIST_PAGE
  const [activeFilterId, setActiveFilterId] = useState(sheet.filters[0].id)
  const items: unknown[] = []

  if (!visible) {
    return null
  }

  const isEmpty = items.length === 0
  const canConfirm = !isEmpty
  const scrollBottomPadding =
    sheet.confirmButtonBottom + sheet.confirmButtonHeight + filterToTipGap

  const handleConfirm = () => {
    if (!canConfirm) {
      return
    }
    onConfirm?.()
  }

  return (
    <View className='fixed inset-0 z-[10002] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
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
          <Text className='w-full shrink-0 self-stretch text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
            {sheet.title}
          </Text>

          <View
            className='box-border w-full shrink-0'
            style={{ marginTop: `${sheet.titleToContentGap}px` }}
          >
            <RecordListFilterBar
              filters={sheet.filters}
              activeFilterId={activeFilterId}
              showManage={false}
              onFilterChange={setActiveFilterId}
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
              ) : null}
            </View>
          </ScrollView>

          <View
            className='absolute left-0 box-border flex w-full justify-center'
            style={{ bottom: `${sheet.confirmButtonBottom}px` }}
          >
            <View
              className='box-border flex items-center justify-center'
              style={{
                width: `${sheet.confirmButtonWidth}px`,
                height: `${sheet.confirmButtonHeight}px`,
                borderRadius: `${sheet.confirmButtonRadius}px`,
                backgroundColor: sheet.confirmButtonBackground,
                opacity: canConfirm ? 1 : sheet.confirmButtonDisabledOpacity,
              }}
              onClick={handleConfirm}
            >
              <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>
                {sheet.confirmLabel}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}
