import { View } from '@tarojs/components'

import { DownloadRecordBrowse } from '@/components/DownloadRecordBrowse/DownloadRecordBrowse'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { DOWNLOAD_RECORD_PAGE } from '@/constants/downloadRecord'
import { PAGE_HEADER } from '@/constants/pageHeader'
import { RECORD_LIST_PAGE } from '@/constants/recordListPage'

export default function DownloadRecordPage() {
  const contentHeight = PAGE_HEADER.regionTop + 22 + RECORD_LIST_PAGE.headerToFilterGap

  return (
    <SecondaryPageLayout
      title={DOWNLOAD_RECORD_PAGE.title}
      backgroundColor={RECORD_LIST_PAGE.background}
      headerToContentGap={RECORD_LIST_PAGE.headerToFilterGap}
    >
      <View
        className='box-border flex w-full flex-col'
        style={{ height: `calc(100vh - ${contentHeight}px)` }}
      >
        <DownloadRecordBrowse />
      </View>
    </SecondaryPageLayout>
  )
}
