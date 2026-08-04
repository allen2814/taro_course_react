/** 下单页顶部背景 */
export const ORDER_HERO_BG =
  'http://oss-api-audio.zuidie.net/taro/chat/65268d6935584921b84e38e280115eee/5f2df25fd3c0d93535420f394d5a2a6d.png'

export const ORDER_PAGE = {
  heroWidth: 375,
  heroHeight: 230,
  tabTop: 142,
  tabWidth: 60,
  tabHeight: 28,
  tabPadding: 10,
  tabRadius: 47,
  tabGap: 12,
  tabToListGap: 20,
  listPaddingX: 16,
  cardWidth: 343,
  cardHeight: 114,
  cardRadius: 12,
  cardPaddingY: 14,
  cardPaddingX: 12,
  cardGap: 12,
  coverSize: 74,
  coverToInfoGap: 14,
  nameToGenderGap: 4,
  genderIconSize: 16,
  nameToTagsGap: 6,
  tagsGap: 6,
  tagsToMetaGap: 16,
  starSize: 11,
  starToScoreGap: 4,
  scoreToServiceGap: 10,
  priceRight: 12,
  priceBottom: 7,
  confirm: {
    width: 280,
    height: 155,
    radius: 16,
    paddingTop: 22,
    paddingX: 32,
    paddingBottom: 19,
    titleToDescGap: 10,
    descToActionsGap: 20,
    btnWidth: 100,
    btnHeight: 38,
    btnPaddingY: 9,
    btnPaddingX: 37,
    btnRadius: 24,
    btnGap: 16,
  },
  icons: {
    heroBg: ORDER_HERO_BG,
    male:
      'http://oss-api-audio.zuidie.net/taro/chat/335e1ffdf17f45dfa7283c9968b5c862/cf8e52ebf2b95e9cd01063a7ffeb9923.png',
    female:
      'http://oss-api-audio.zuidie.net/taro/chat/8f978beeccd442c2980415eb1be0acc9/afbd497456e106a613f44759b9880cb3.png',
    star:
      'http://oss-api-audio.zuidie.net/taro/chat/31f492962f7642deaab3a9e4670418a3/687bc259abf00c109caba6bcb3b410b1.png',
  },
} as const

export type OrderTabKey = 'all' | 'voice' | 'text' | 'recommend'

export const ORDER_TABS: { key: OrderTabKey; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'voice', label: '语音' },
  { key: 'text', label: '文字' },
  { key: 'recommend', label: '推荐' },
]

export type OrderGender = 'male' | 'female'

export type OrderListItem = {
  id: string
  name: string
  gender: OrderGender
  cover: string
  tags: string[]
  rating: string
  serviceCount: number
  price: number
  duration: string
  /** 服务类型，用于 tab 筛选 */
  category: 'voice' | 'text'
  /** 是否推荐 */
  recommend: boolean
  /** 是否已选，后续由接口字段判断 */
  selected: boolean
}

const MOCK_COVER =
  'http://oss-api-audio.zuidie.net/taro/chat/0950120ca8a14ff8bdfd3735a3ee50e6/b660e9f23b2f0d7ab67f927b6dd9ee2c.png'

/** 下单列表 mock 数据 */
export const MOCK_ORDER_LIST: OrderListItem[] = [
  {
    id: '1',
    name: '昵称昵称昵称',
    gender: 'female',
    cover: MOCK_COVER,
    tags: ['温柔治愈', '耐心倾听'],
    rating: '5.0',
    serviceCount: 1283,
    price: 29,
    duration: '30分钟',
    category: 'voice',
    recommend: true,
    selected: true,
  },
  {
    id: '2',
    name: '星月陪伴',
    gender: 'male',
    cover: MOCK_COVER,
    tags: ['温柔阳光', '耐心倾听'],
    rating: '4.9',
    serviceCount: 856,
    price: 39,
    duration: '30分钟',
    category: 'text',
    recommend: true,
    selected: false,
  },
  {
    id: '3',
    name: '暖阳倾听',
    gender: 'female',
    cover: MOCK_COVER,
    tags: ['温柔治愈', '情感疏导'],
    rating: '5.0',
    serviceCount: 2104,
    price: 49,
    duration: '60分钟',
    category: 'voice',
    recommend: false,
    selected: false,
  },
  {
    id: '4',
    name: '夜色树洞',
    gender: 'male',
    cover: MOCK_COVER,
    tags: ['耐心倾听', '温柔阳光'],
    rating: '4.8',
    serviceCount: 632,
    price: 29,
    duration: '30分钟',
    category: 'text',
    recommend: true,
    selected: true,
  },
  {
    id: '5',
    name: '小鹿陪聊',
    gender: 'female',
    cover: MOCK_COVER,
    tags: ['温柔治愈'],
    rating: '4.9',
    serviceCount: 445,
    price: 19,
    duration: '30分钟',
    category: 'voice',
    recommend: false,
    selected: false,
  },
  {
    id: '6',
    name: '清风文字',
    gender: 'male',
    cover: MOCK_COVER,
    tags: ['耐心倾听', '情感疏导', '温柔阳光'],
    rating: '5.0',
    serviceCount: 1789,
    price: 35,
    duration: '45分钟',
    category: 'text',
    recommend: false,
    selected: false,
  },
]
