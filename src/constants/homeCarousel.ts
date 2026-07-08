export type HomeCarouselItem = {
  id: string
  cover: string
}

/** 首页封面轮播数据（后续可替换为接口返回） */
export const HOME_CAROUSEL_ITEMS: HomeCarouselItem[] = [
  {
    id: '1',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/9df1a2f67d3aef29632c25dbced0cbd1/97d757b78e4d72c432e6561fca63460e.png',
  },
  {
    id: '2',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/af12548c8fed198d45728f0d0ac84565/82a554df3b0dd214291b49515fdc5c1c.png',
  },
  {
    id: '3',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/252c101df5dd9eb4d1fc191b19ab3700/2f40fc9a967872f26efd1730695123e0.png',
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
