import { useState } from 'react'

import { RecordListPage } from '@/components/RecordListPage/RecordListPage'
import { HISTORY_RECORD_PAGE } from '@/constants/historyRecord'

export default function HistoryRecordPage() {
  const [activeFilterId, setActiveFilterId] = useState(HISTORY_RECORD_PAGE.filters[0].id)

  return (
    <RecordListPage
      title={HISTORY_RECORD_PAGE.title}
      filters={HISTORY_RECORD_PAGE.filters}
      activeFilterId={activeFilterId}
      tipText={HISTORY_RECORD_PAGE.tipText}
      emptyTitle={HISTORY_RECORD_PAGE.emptyTitle}
      emptySubtitle={HISTORY_RECORD_PAGE.emptySubtitle}
      onFilterChange={setActiveFilterId}
    />
  )
}
