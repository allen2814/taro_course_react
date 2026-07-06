import { View } from '@tarojs/components'

import { HistoryRecordBrowse } from '@/components/HistoryRecordBrowse/HistoryRecordBrowse'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { HISTORY_RECORD_PAGE } from '@/constants/historyRecord'
import { PAGE_HEADER } from '@/constants/pageHeader'
import { RECORD_LIST_PAGE } from '@/constants/recordListPage'

export default function HistoryRecordPage() {
  const contentHeight = PAGE_HEADER.regionTop + 22 + RECORD_LIST_PAGE.headerToFilterGap

  return (
    <SecondaryPageLayout
      title={HISTORY_RECORD_PAGE.title}
      backgroundColor={RECORD_LIST_PAGE.background}
      headerToContentGap={RECORD_LIST_PAGE.headerToFilterGap}
    >
      <View
        className='box-border flex w-full flex-col'
        style={{ height: `calc(100vh - ${contentHeight}px)` }}
      >
        <HistoryRecordBrowse layout='page' />
      </View>
    </SecondaryPageLayout>
  )
}
