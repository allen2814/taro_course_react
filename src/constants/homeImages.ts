/** 首页顶部背景 */
export const HOME_HERO_BG =
  'http://oss-api-audio.zuidie.net/taro/chat/0950120ca8a14ff8bdfd3735a3ee50e6/b660e9f23b2f0d7ab67f927b6dd9ee2c.png'

export const HOME_PAGE = {
  paddingX: 16,
  heroWidth: 375,
  heroHeight: 248,
  decoTop: 14,
  decoWidth: 60,
  decoHeight: 43,
  decoToBannerGap: 14,
  bannerWidth: 343,
  bannerHeight: 138,
  featureTop: 229,
  featureWidth: 166,
  featureHeight: 100,
  featureGap: 11,
  featureToSectionGap: 20,
  sectionToListGap: 16,
  refreshSize: 15,
  refreshToMoreGap: 12,
  moreToArrowGap: 2,
  arrowWidth: 7,
  arrowHeight: 13,
  listItemWidth: 100,
  listItemHeight: 168,
  listItemRadius: 8,
  listItemGapX: 14,
  listItemGapY: 16,
  coverHeight: 100,
  nameToDescGap: 1,
  descToTagGap: 7,
  tagToBottomGap: 5,
  tagPaddingY: 1,
  tagPaddingX: 8,
  tagRadius: 24,
  icons: {
    heroBg: HOME_HERO_BG,
    deco:
      'http://oss-api-audio.zuidie.net/taro/chat/ab39fbd83c2b4aa68f6e043b68cfe78b/53e5345f7079589dd4417b356dfafdb3.png',
    bottomBanner:
      'http://oss-api-audio.zuidie.net/taro/chat/61a98423e84f46f089828b086d3063d6/77652a646579cc12b4a497babf510c21.png',
    featureVoice:
      'http://oss-api-audio.zuidie.net/taro/chat/c7e3184680f64a8d938777cd386450b1/f2317ff1b4dddd3bb9df7b96d61d9aa1.png',
    featureText:
      'http://oss-api-audio.zuidie.net/taro/chat/c2e4052424bd475fa6c2181eb1b5a297/1c716d92864569a1abf681b7ac9e0246.png',
    refresh:
      'http://oss-api-audio.zuidie.net/taro/chat/b030e9dd88214c8c99368d48d0c58111/a100499907d00ef816ad574d09ab1229.png',
    moreArrow:
      'http://oss-api-audio.zuidie.net/taro/chat/4292353602934e98957118fe7a011b09/9b3b6f197d350d955bb7b62e332a17bc.png',
  },
} as const

export type CompanionTagType = 'voice' | 'text'

export type CompanionListItem = {
  id: string
  name: string
  description: string
  cover: string
  tag: CompanionTagType
}

export const COMPANION_TAG_STYLE = {
  voice: {
    label: '语音',
    background: '#EDE8FF',
    color: '#8b7bff',
  },
  text: {
    label: '文字',
    background: '#FEF3DB',
    color: '#f8b91b',
  },
} as const

const MOCK_COVER =
  'http://oss-api-audio.zuidie.net/taro/chat/0950120ca8a14ff8bdfd3735a3ee50e6/b660e9f23b2f0d7ab67f927b6dd9ee2c.png'

/** 推荐陪伴 mock 数据 */
export const MOCK_COMPANIONS: CompanionListItem[] = [
  {
    id: '1',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'voice',
  },
  {
    id: '2',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'text',
  },
  {
    id: '3',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'voice',
  },
  {
    id: '4',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'text',
  },
  {
    id: '5',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'voice',
  },
  {
    id: '6',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'text',
  },
  {
    id: '7',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'voice',
  },
  {
    id: '8',
    name: '星月',
    description: '说明说明说明',
    cover: MOCK_COVER,
    tag: 'text',
  },
]

export const TABBAR = {
  width: 375,
  height: 78,
  paddingY: 17,
  paddingX: 51,
  iconSize: 24,
  iconToLabelGap: 2,
} as const

export const TABBAR_ITEMS = [
  {
    key: 'home' as const,
    label: '首页',
    url: '/pages/index/index',
    selected:
      'http://oss-api-audio.zuidie.net/taro/chat/131abd0fcfbd47b0aafa9adf8fdd453b/50998098b9b9957dc7c679966aa02197.png',
    default:
      'http://oss-api-audio.zuidie.net/taro/chat/71a9e89e69b9488080ea9d3a1ddb77e5/3a9d9b88abd905bc087e8fa5691cb7e2.png',
  },
  {
    key: 'order' as const,
    label: '下单',
    url: '/pages/resources/index',
    selected:
      'http://oss-api-audio.zuidie.net/taro/chat/196ac5675c6f45fdaf62d8c5d9ad0154/7111edc9dc45a12c6dad78b87d53fcac.png',
    default:
      'http://oss-api-audio.zuidie.net/taro/chat/86c7b67eab6d481ebad62ac1ff9b825f/db0cdcbbafdc09b35519014526b9039a.png',
  },
  {
    key: 'mine' as const,
    label: '我的',
    url: '/pages/mine/index',
    selected:
      'http://oss-api-audio.zuidie.net/taro/chat/335e1ffdf17f45dfa7283c9968b5c862/cf8e52ebf2b95e9cd01063a7ffeb9923.png',
    default:
      'http://oss-api-audio.zuidie.net/taro/chat/aa24204236ba419f99df126fba04d494/b0bde357de268770ce8ed657924d10a7.png',
  },
] as const

export type TabKey = (typeof TABBAR_ITEMS)[number]['key']

/** @deprecated 兼容旧引用 */
export const HOME_BG = HOME_HERO_BG

/** @deprecated 兼容旧引用 */
export const TABBAR_ICONS = {
  home: {
    selected: TABBAR_ITEMS[0].selected,
    default: TABBAR_ITEMS[0].default,
  },
  order: {
    selected: TABBAR_ITEMS[1].selected,
    default: TABBAR_ITEMS[1].default,
  },
  resources: {
    selected: TABBAR_ITEMS[1].selected,
    default: TABBAR_ITEMS[1].default,
  },
  mine: {
    selected: TABBAR_ITEMS[2].selected,
    default: TABBAR_ITEMS[2].default,
  },
} as const
