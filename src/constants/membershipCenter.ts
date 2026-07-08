import { LOGIN_POPUP } from '@/constants/loginPopup'

export type MembershipTierKey = 'basic' | 'standard' | 'premium'

export type MembershipPlanId = 'monthly' | 'quarterly' | 'yearly'

export type MembershipPlan = {
  id: MembershipPlanId
  label: string
  price: number
  monthlyPrice: number
  showBestValue?: boolean
}

export type MembershipTier = {
  id: MembershipTierKey
  label: string
  pointsPerMonth: number
  projectSlots: number
  plans: MembershipPlan[]
}

const SHARED_BENEFITS = [
  '无限次免费无水印下载',
  '生图/生视频优先排队',
  '新功能优先免费体验',
] as const

export const MEMBERSHIP_CENTER_PAGE = {
  path: '/subPackages/membership/index',
  title: '会员中心',
  backgroundImage:
    'https://oss-api-audio.zuidie.net/h5/drama/60c1e0b3d2eaf79088b004be3bab5fdb/8cd22f6ad1e749909af0f3c4afdb4e6a.png',
  paddingX: 16,
  headerToTabsGap: 20,
  tabsToPointsGap: 14,
  pointsToBenefitsGap: 12,
  benefitGap: 12,
  benefitsToPanelGap: 20,
  panelWidth: 375,
  panelHeight: 418,
  panelRadius: 16,
  panelBackground: '#ffffff',
  panelPaddingTop: 16,
  panelTitleToPlansGap: 14,
  planGap: 11,
  plansToBuyPointsGap: 12,
  buyPointsArrowGap: 11,
  tabActivePaddingY: 8,
  tabActivePaddingX: 24,
  tabActiveRadius: 100,
  tabActiveBackground: '#000000b3',
  tabInactiveWidth: 108,
  planPaddingY: 10,
  planPaddingX: 12,
  planRadius: 12,
  planBorderWidth: 1.5,
  planBorderColor: '#2C2C3C',
  planActiveBackground: '#2C2C3C',
  bestValuePaddingY: 2,
  bestValuePaddingX: 6,
  bestValueRadius: 100,
  bestValueBackground: '#6366F1',
  bestValueGap: 8,
  footerBottom: 44,
  buyToAgreementGap: 14,
  buyButtonWidth: 343,
  buyButtonHeight: 40,
  buyButtonRadius: 20,
  buyBackground: '#6366F1',
  checkboxUnchecked: LOGIN_POPUP.checkboxUnchecked,
  checkboxChecked: LOGIN_POPUP.checkboxChecked,
  checkboxSize: LOGIN_POPUP.checkboxSize,
  agreementLineHeight: 18.82,
  paymentAgreementUrl: 'https://d.zuidie.net/article/rabbit_u/payment/index.html',
  estimateNoticeSheet: {
    width: 375,
    height: 251,
    borderRadiusTop: 32,
    background: '#242424',
    paddingTop: 20,
    titleToDescriptionGap: 12,
    descriptionToButtonGap: 27,
    contentWidth: 343,
    buttonWidth: 219,
    buttonHeight: 40,
    buttonRadius: 20,
    buttonBackground: '#6366F1',
    title: '估算说明',
    description:
      '本页面显示的生成数量估算仅为基于理论平均值的理想化预估，不构成对最终产出数量的法律承诺。创作属于艺术行为，因用户对画面精度要求不同、操作习惯差异（如频繁重试）导致的积分过多消耗，平台不予补发或退款。',
    confirmLabel: '我知道了',
  },
  starIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/c491f9f3634d4a6b2b302bb89139865c/a00bbafeedbf6dd2b2ea97967fd17251.png',
  checkIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/82ea52921d72f6dcc0feaec4dac1376a/83ed8b286a5c0e5259f86158259653cb.png',
  infoIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/787aab511db6c669d6772e9299aafa4a/7d4a795365c11272a944963e0c130861.png',
  chevronIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/1cecfb7e2d749529ac4dede08830aa9e/aa3a8d3d5a3b3ce1eac5ff11db883386.png',
  starSize: 20,
  benefitIconSize: 15,
  chevronSize: 13,
  tiers: [
    {
      id: 'basic',
      label: '基础会员',
      pointsPerMonth: 750,
      projectSlots: 50,
      plans: [
        { id: 'monthly', label: '月会员', price: 69, monthlyPrice: 69 },
        { id: 'quarterly', label: '季会员', price: 189, monthlyPrice: 63 },
        {
          id: 'yearly',
          label: '年会员',
          price: 659,
          monthlyPrice: 54.92,
          showBestValue: true,
        },
      ],
    },
    {
      id: 'standard',
      label: '标准会员',
      pointsPerMonth: 3000,
      projectSlots: 200,
      plans: [
        { id: 'monthly', label: '月会员', price: 268, monthlyPrice: 268 },
        { id: 'quarterly', label: '季会员', price: 728, monthlyPrice: 242.67 },
        {
          id: 'yearly',
          label: '年会员',
          price: 2599,
          monthlyPrice: 216.58,
          showBestValue: true,
        },
      ],
    },
    {
      id: 'premium',
      label: '高级会员',
      pointsPerMonth: 8000,
      projectSlots: 1000,
      plans: [
        { id: 'monthly', label: '月会员', price: 698, monthlyPrice: 698 },
        { id: 'quarterly', label: '季会员', price: 1898, monthlyPrice: 632.67 },
        {
          id: 'yearly',
          label: '年会员',
          price: 6888,
          monthlyPrice: 574,
          showBestValue: true,
        },
      ],
    },
  ] satisfies MembershipTier[],
} as const

export function getMembershipBenefits(tier: MembershipTier) {
  return [
    `每月赠送${tier.pointsPerMonth}积分`,
    `${tier.projectSlots}个免费项目席位`,
    ...SHARED_BENEFITS,
  ]
}

export function formatMembershipPrice(price: number) {
  return price.toFixed(2)
}
