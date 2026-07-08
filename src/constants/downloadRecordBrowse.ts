import { LOGIN_POPUP } from '@/constants/loginPopup'
import { DOWNLOAD_RECORD_PAGE } from '@/constants/downloadRecord'

export type DownloadRecordStatus = 'completed' | 'inProgress' | 'failed'

export type DownloadRecordFilterKey = 'all' | DownloadRecordStatus

export type DownloadRecordItem = {
  id: string
  fileName: string
  cover: string
  sizeLabel: string
  status: DownloadRecordStatus
  downloadedAt: number
  progress?: number
  downloadedSizeLabel?: string
  errorMessage?: string
}

export type DownloadRecordGroup = {
  label: string
  sortKey: number
  items: DownloadRecordItem[]
}

const MOCK_COVER =
  'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png'

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

function padTimePart(value: number) {
  return String(value).padStart(2, '0')
}

export function formatDownloadGroupLabel(timestamp: number) {
  const date = new Date(timestamp)
  const now = new Date()
  const todayStart = startOfDay(now)
  const yesterdayStart = todayStart - 86_400_000
  const itemDayStart = startOfDay(date)

  if (itemDayStart === todayStart) {
    return `今天 ${padTimePart(date.getHours())}:${padTimePart(date.getMinutes())}`
  }

  if (itemDayStart === yesterdayStart) {
    return '昨天'
  }

  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}

export function groupDownloadRecordItems(items: DownloadRecordItem[]): DownloadRecordGroup[] {
  const groupMap = new Map<string, DownloadRecordGroup>()

  items.forEach((item) => {
    const label = formatDownloadGroupLabel(item.downloadedAt)
    const existing = groupMap.get(label)
    if (existing) {
      existing.items.push(item)
      existing.sortKey = Math.max(existing.sortKey, item.downloadedAt)
      return
    }

    groupMap.set(label, {
      label,
      sortKey: item.downloadedAt,
      items: [item],
    })
  })

  return [...groupMap.values()]
    .map((group) => ({
      ...group,
      items: [...group.items].sort((a, b) => b.downloadedAt - a.downloadedAt),
    }))
    .sort((a, b) => b.sortKey - a.sortKey)
}

export function filterDownloadRecordItems(
  items: DownloadRecordItem[],
  filterId: DownloadRecordFilterKey,
) {
  if (filterId === 'all') {
    return items
  }

  return items.filter((item) => item.status === filterId)
}

export function buildDownloadRecordFilters(items: DownloadRecordItem[]) {
  const countByStatus = (status: DownloadRecordStatus) =>
    items.filter((item) => item.status === status).length

  return [
    { id: 'all', label: '全部' },
    { id: 'completed', label: `已完成${countByStatus('completed')}` },
    { id: 'inProgress', label: `进行中${countByStatus('inProgress')}` },
    { id: 'failed', label: `失败${countByStatus('failed')}` },
  ] as const
}

function createMockTimestamp(offsetMs: number) {
  return Date.now() + offsetMs
}

export const DOWNLOAD_RECORD_BROWSE = {
  paddingX: 16,
  groupGap: 20,
  groupTitleToItemsGap: 12,
  itemGap: 12,
  itemWidth: 343,
  itemHeight: 132,
  itemRadius: 12,
  itemBackground: '#272A31',
  itemPadding: 16,
  itemSelectedBorderColor: '#6366F1',
  itemSelectedBorderWidth: 1.5,
  coverSize: 100,
  coverRadius: 12,
  coverFallbackBackground: '#D9D9D9',
  coverToContentGap: 12,
  titleToMetaGap: 2,
  metaToRetryGap: 8,
  metaToProgressGap: 26,
  progressTrackWidth: 156,
  progressTrackHeight: 8,
  progressTrackRadius: 29,
  progressTrackBackground: '#4E4E4E',
  progressFillBackground: '#6366F1',
  progressToPercentGap: 20,
  manageCheckboxSize: 20,
  manageCheckboxGap: 16,
  manageBarWidth: 375,
  manageBarHeight: 108,
  manageBarBackground: '#2B2B2B',
  manageBarPaddingTop: 22,
  manageBarPaddingX: 80,
  manageBarPaddingBottom: 46,
  manageActionSize: 40,
  checkboxUnchecked: LOGIN_POPUP.checkboxUnchecked,
  checkboxChecked: LOGIN_POPUP.checkboxChecked,
  icons: {
    failed:
      'https://oss-api-audio.zuidie.net/h5/drama/b4ea1110335eb51d4916687768b197da/dc946aafc517d6ad869103fd167c3e4d.png',
    retry:
      'https://oss-api-audio.zuidie.net/h5/drama/68e2ea69527044c0083f4ca4022624db/ca3b248f2a80343ffaf5bace66333601.png',
    delete:
      'https://oss-api-audio.zuidie.net/h5/drama/7d979af2f91334d17b02f7b776814b0c/460dc26d5ea6376e791a933189fe0d5d.png',
  },
  failedIconSize: 20,
  retryButtonSize: 35,
  completedMetaSuffix: '已保存至手机相册',
  inProgressMetaSuffix: '下载中',
  deleteConfirm: {
    title: '确认移除选中的下载记录？',
    description:
      '记录删除后不可恢复。（注意：此操作无法同步删除您手机系统相册中的内容。）',
  },
  mockItems: [
    {
      id: 'download-today-completed',
      fileName: '短片名称.mp4',
      cover: MOCK_COVER,
      sizeLabel: '1.6MB',
      status: 'completed' as const,
      downloadedAt: createMockTimestamp(-2 * 3_600_000),
    },
    {
      id: 'download-today-progress',
      fileName: '短片名称.mp4',
      cover: MOCK_COVER,
      sizeLabel: '1.6MB',
      downloadedSizeLabel: '936.1KB',
      status: 'inProgress' as const,
      progress: 90,
      downloadedAt: createMockTimestamp(-5 * 3_600_000),
    },
    {
      id: 'download-today-failed',
      fileName: '短片名称.mp4',
      cover: MOCK_COVER,
      sizeLabel: '1.6MB',
      status: 'failed' as const,
      errorMessage: '下载意外中断',
      downloadedAt: createMockTimestamp(-6 * 3_600_000),
    },
    {
      id: 'download-yesterday-completed',
      fileName: '短片名称.mp4',
      cover: MOCK_COVER,
      sizeLabel: '1.6MB',
      status: 'completed' as const,
      downloadedAt: createMockTimestamp(-30 * 3_600_000),
    },
    {
      id: 'download-date-completed',
      fileName: '短片名称.mp4',
      cover: MOCK_COVER,
      sizeLabel: '1.6MB',
      status: 'completed' as const,
      downloadedAt: new Date(2026, 6, 4, 15, 20).getTime(),
    },
  ] satisfies DownloadRecordItem[],
  page: DOWNLOAD_RECORD_PAGE,
} as const
