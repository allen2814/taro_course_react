export type HomeCarouselItem = {
  id: string
  cover: string
}

/** 首页封面轮播数据（后续可替换为接口返回） */
export const HOME_CAROUSEL_ITEMS: HomeCarouselItem[] = [
  {
    id: '1',
    cover:
      'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/c15104726b4e1db0d84c6b313759be13/d0384f77a88f071e9fb96d942dcb5fea.png',
  },
  {
    id: '2',
    cover:
      'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/2efdce556096ae3145dcce46892672f4/11738a51bc83004819b2cec901f235d8.png',
  },
  {
    id: '3',
    cover:
      'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/8da43bb5dbeed92f9aff9b33237cdee7/8ee93e0c6fb64d7f4af017823f3dd17a.png',
  },
  {
    id: '4',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/7683829e648fdee6c1dcc35f486d566b/423453986f613c3ad491822b75b9e595.png',
  },
  {
    id: '5',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/7683829e648fdee6c1dcc35f486d566b/423453986f613c3ad491822b75b9e595.png',
  },
]

export const HOME_CAROUSEL = {
  cardWidth: 170,
  cardHeight: 307,
  /** 旋转后相邻卡片视觉间隔 */
  gap: 24,
  sideDrop: 44,
  sideRotate: 10,
  /** 轮播区域顶边距屏幕顶部 */
  regionTop: 128,
  /** 轮播下方到底部背景效果图与标题的间距 */
  heroTextMarginTop: 16,
  heroBottomEffect: {
    width: 287,
    height: 106,
    titleGap: 14,
    image:
      'https://oss-api-audio.zuidie.net/h5/drama/e7507de9784c7b0077010cf897896cb0/2834b102d6afe1c1a4deb5daa14584cb.png',
  },
} as const

const { cardWidth, cardHeight, gap, sideRotate } = HOME_CAROUSEL

/**
 * 按「旋转后视觉间隔 gap」反算相邻卡片中心水平距。
 * 若直接用 cardWidth + gap，侧卡旋转 30° 后会与中间卡重叠。
 */
export function getCarouselCenterStep(
  width = cardWidth,
  height = cardHeight,
  visualGap = gap,
  rotateDeg = sideRotate,
): number {
  const rad = (rotateDeg * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  const hw = width / 2
  const hh = height / 2
  const corners: [number, number][] = [
    [hw, hh],
    [hw, -hh],
    [-hw, hh],
    [-hw, -hh],
  ]

  /** 左侧卡片 rotate(-θ) 的最右缘（相对卡片中心） */
  const rightExtentLeft = Math.max(...corners.map(([x, y]) => x * cos + y * sin))
  /** 右侧卡片 rotate(+θ) 的最左缘（相对卡片中心） */
  const leftExtentRight = Math.min(...corners.map(([x, y]) => x * cos - y * sin))

  const stepFromLeft = visualGap + hw + rightExtentLeft
  const stepFromRight = visualGap + hw - leftExtentRight

  return Math.max(stepFromLeft, stepFromRight)
}

export const HOME_CAROUSEL_CENTER_STEP = getCarouselCenterStep()
