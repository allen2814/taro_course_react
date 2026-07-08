import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { LOGIN_POPUP } from '@/constants/loginPopup'

export type PointsRechargeTier = {
  id: string
  points: number
  price: number
}

export const POINTS_RECHARGE_PAGE = {
  path: '/subPackages/pointsRecharge/index',
  title: '积分充值',
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  headerToPanelGap: 24,
  panelWidth: 343,
  panelHeight: 127,
  panelBackground:
    'https://oss-api-audio.zuidie.net/h5/drama/12e545da1f0d650991e44592c60cd2b4/4c12795d5e9f916b99d0b8a05fafcf71.png',
  panelPaddingTop: 21,
  panelPaddingBottom: 21,
  panelPaddingLeft: 12,
  titleToBalanceGap: 2,
  balanceToBreakdownGap: 5,
  panelToSectionGap: 21.5,
  sectionTitleToTiersGap: 12,
  tiersToUsageGap: 20,
  usageTitleToListGap: 12,
  usageItemGap: 16,
  tierWidth: 107,
  tierHeight: 82,
  tierGap: 11,
  tierRadius: 8,
  tierActiveBackground: '#6366F126',
  tierActiveBorder: '#6366F1',
  tierInactiveBackground: '#393939',
  footerBottom: 44,
  buyToAgreementGap: 14,
  buyButtonWidth: 343,
  buyButtonHeight: 40,
  buyButtonRadius: 20,
  buyBackground: '#6366F1',
  arrowIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/b9caf8d5e1f2f58768e53a2af90a8960/3db43f44555892f6f50a42d63abec222.png',
  arrowSize: 15,
  arrowGap: 10,
  checkboxUnchecked: LOGIN_POPUP.checkboxUnchecked,
  checkboxChecked: LOGIN_POPUP.checkboxChecked,
  checkboxSize: LOGIN_POPUP.checkboxSize,
  agreementLineHeight: 18.82,
  paymentAgreementUrl: 'https://d.zuidie.net/article/rabbit_u/payment/index.html',
  balance: {
    total: 300,
    subscription: 0,
    recharge: 0,
    gift: 100,
  },
  tiers: [
    { id: 'tier-500', points: 500, price: 50 },
    { id: 'tier-750', points: 750, price: 75 },
    { id: 'tier-1500', points: 1500, price: 150 },
    { id: 'tier-2250', points: 2250, price: 225 },
    { id: 'tier-4500', points: 4500, price: 450 },
    { id: 'tier-9000', points: 9000, price: 900 },
  ] satisfies PointsRechargeTier[],
  usageItems: [
    {
      id: 'image',
      title: '图像生成',
      description: '一键定调，生成电影级剧照与分镜参考图',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/5c38ab25da8046dff72c37d3066d20d5/c5c7f3a031f6c4b138e92a9ab4b0bebd.png',
    },
    {
      id: 'video',
      title: '视频创作',
      description: 'Seedance 2.0 原生驱动，体验电影级创作效果',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/bd2fdbdc4df1526b34a6684587573633/2999f7ffa227c032fa70893485943c32.png',
    },
  ],
} as const

export function formatRechargePrice(price: number) {
  return price.toFixed(2)
}
