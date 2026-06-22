import type { RecordListFilterOption } from '@/constants/recordListPage'

export const DOWNLOAD_RECORD_PAGE = {
  path: '/subPackages/download/index',
  title: '下载记录',
  tipText: '仅保存近7天内的下载记录。可长按记录手动清理。',
  emptyTitle: '暂无下载记录',
  emptySubtitle: '下载的内容将显示在这里',
  filters: [
    { id: 'all', label: '全部' },
    { id: 'completed', label: '已完成', count: 0 },
    { id: 'inProgress', label: '进行中', count: 0 },
    { id: 'failed', label: '失败', count: 0 },
  ] satisfies RecordListFilterOption[],
} as const
