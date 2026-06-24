import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'
import { CREATE_STORY_PAGE } from '@/constants/createStory'

export function getAiOptimizeOverlaySize() {
  const { contentWidth } = CREATE_STORY_PAGE
  const { textareaHeight, textareaPaddingX, textareaPaddingY, loadingGifSize } = CREATE_STORY_SCRIPT_STEP
  const innerWidth = contentWidth - textareaPaddingX * 2
  const innerHeight = textareaHeight - textareaPaddingY * 2

  return Math.min(loadingGifSize, innerWidth, innerHeight)
}
