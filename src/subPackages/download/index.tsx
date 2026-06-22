import { useState } from 'react'

import { RecordListPage } from '@/components/RecordListPage/RecordListPage'
import { DOWNLOAD_RECORD_PAGE } from '@/constants/downloadRecord'

export default function DownloadRecordPage() {
  const [activeFilterId, setActiveFilterId] = useState(DOWNLOAD_RECORD_PAGE.filters[0].id)

  return (
    <RecordListPage
      title={DOWNLOAD_RECORD_PAGE.title}
      filters={DOWNLOAD_RECORD_PAGE.filters}
      activeFilterId={activeFilterId}
      tipText={DOWNLOAD_RECORD_PAGE.tipText}
      emptyTitle={DOWNLOAD_RECORD_PAGE.emptyTitle}
      emptySubtitle={DOWNLOAD_RECORD_PAGE.emptySubtitle}
      onFilterChange={setActiveFilterId}
    />
  )
}
