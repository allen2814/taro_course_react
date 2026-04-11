/** 设计稿宽度 375，横向用 vw */
export const px2vw = (px: number) => `${(px / 375) * 100}vw`

/** 设计稿高度 812，纵向用 vh */
export const px2vh = (px: number) => `${(px / 812) * 100}vh`
