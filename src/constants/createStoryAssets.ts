import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { LOTTIE_ANIMATIONS, LOTTIE_SIZES } from '@/constants/lottieAnimations'

export const CREATE_STORY_ASSETS_STEP = {
  dividerToContentGap: CREATE_STORY_PAGE.dividerToContentGap,
  paddingX: 16,
  animationSize: LOTTIE_SIZES.assetParsing,
  titleToAnimationGap: 16,
  animation: LOTTIE_ANIMATIONS.assetParsing,
} as const
