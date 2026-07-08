import { CREATE_STORY_PAGE } from '@/constants/createStory'

export const INSUFFICIENT_POINTS_POPUP = {
  width: 306,
  height: 214,
  borderRadius: 16,
  background: CREATE_STORY_PAGE.background,
  closeIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/5bece0b5ddfb47ad57b177b91d8c94dc/a5a340ab3264f4e6b84d7f65d8392121.png',
  closeIconSize: 18,
  closeTop: 16,
  closeRight: 16,
  titleTop: 22,
  titleToMessageGap: 10,
  messageToRechargeGap: 20,
  rechargeButtonWidth: 266,
  rechargeButtonHeight: 62,
  rechargeButtonRadius: 12,
  rechargeButtonBackground: '#6366F1',
  rechargeToCancelGap: 16,
  highlightColor: '#6366F1',
  title: '积分不足',
  rechargeTitle: '去充值',
  rechargeSubtitle: '获得更多积分继续创作',
  cancelLabel: '取消',
} as const

export function formatInsufficientPointsMessage(
  remainingPoints: number,
  requiredPoints: number,
) {
  return {
    prefix: '当前剩余积分 ',
    remaining: `${remainingPoints}`,
    middle: ' ，需要 ',
    required: `${requiredPoints}`,
    suffix: ' 积分才能继续操作',
  }
}
