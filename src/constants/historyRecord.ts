import type { RecordListFilterOption } from '@/constants/recordListPage'

export const HISTORY_RECORD_PAGE = {
  path: '/subPackages/history/index',
  title: '历史生成记录',
  tipText:
    '系统将自动清理超过7天的历史生成素材。清理历史生成记录【不影响】已保存至项目资产、已选用至分镜的文件。',
  emptyTitle: '暂无生成记录',
  emptySubtitle: '快去创作你的第一个作品吧~',
  filters: [
    { id: 'all', label: '全部' },
    { id: 'image', label: '图片' },
    { id: 'video', label: '视频' },
  ] satisfies RecordListFilterOption[],
} as const
