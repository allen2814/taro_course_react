import { POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

export type PointsDetailType = 'income' | 'expense'

export type PointsDetailFilterId = 'all' | 'expense' | 'income'

export type PointsDetailRecord = {
  id: string
  title: string
  time: string
  amount: number
  type: PointsDetailType
}

export const POINTS_DETAIL_POPUP = {
  width: 375,
  height: 493,
  background: '#242424',
  borderRadiusTop: 16,
  paddingTop: 20,
  paddingX: 16,
  titleToBalanceGap: 2,
  balanceToBreakdownGap: 5,
  breakdownToFilterGap: 20,
  filterGap: 8,
  filterPaddingY: 6,
  filterPaddingX: 22,
  filterRadius: 29,
  filterActiveBackground: '#6366F1',
  filterInactiveBackground: '#393939',
  filterToListGap: 16,
  listItemGap: 16,
  listEndGap: 16,
  footerBottom: 50,
  primaryButtonWidth: 343,
  primaryButtonHeight: 40,
  primaryButtonRadius: 20,
  primaryButtonBackground: '#6366F1',
  primaryToSecondaryGap: 12,
  secondaryTextLineHeight: 18,
  fadeHeight: 40,
  balance: POINTS_RECHARGE_PAGE.balance,
  filters: [
    { id: 'all', label: '全部' },
    { id: 'expense', label: '消耗' },
    { id: 'income', label: '收入' },
  ] satisfies { id: PointsDetailFilterId; label: string }[],
  records: [
    {
      id: 'record-1',
      title: '首次绑定手机号赠送',
      time: '2026-06-16 09:49',
      amount: 100,
      type: 'income',
    },
    {
      id: 'record-2',
      title: '图像生成消耗',
      time: '2026-06-15 18:20',
      amount: -20,
      type: 'expense',
    },
    {
      id: 'record-3',
      title: '新用户登录赠送',
      time: '2026-06-14 10:05',
      amount: 100,
      type: 'income',
    },
  ] satisfies PointsDetailRecord[],
} as const

export function formatPointsDetailAmount(amount: number) {
  return amount > 0 ? `+${amount}` : `${amount}`
}

export function filterPointsDetailRecords(
  records: readonly PointsDetailRecord[],
  filterId: PointsDetailFilterId,
) {
  if (filterId === 'all') {
    return records
  }
  return records.filter((record) => record.type === filterId)
}

export function getPointsDetailFooterBlockHeight(popup = POINTS_DETAIL_POPUP) {
  return (
    popup.footerBottom +
    popup.secondaryTextLineHeight +
    popup.primaryToSecondaryGap +
    popup.primaryButtonHeight
  )
}

export function getPointsDetailListScrollInset(popup = POINTS_DETAIL_POPUP) {
  return getPointsDetailFooterBlockHeight(popup)
}

export function getPointsDetailFadeBottomOffset(popup = POINTS_DETAIL_POPUP) {
  return getPointsDetailFooterBlockHeight(popup)
}
