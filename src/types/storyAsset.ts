import type { VideoAspectRatio } from '@/constants/createStory'

export type StoryAssetDraft = {
  id: string
  activeStep: number
  maxCompletedStep: number
  filmName: string
  aspectRatio: VideoAspectRatio
  artStyleId: string
  scriptContent: string
  assetsParsed: boolean
  assetsParseKey: number
  storyboardGenerated: boolean
  storyboardGenerateKey: number
  filmComposed: boolean
  hasNewStoryboardsSinceCompose: boolean
  previewGenerateKey: number
  previewSynthesized: boolean
  mode: 'step' | 'one_click'
  updatedAt: number
}

export type CreateStoryPersistState = Omit<StoryAssetDraft, 'id' | 'mode' | 'updatedAt'>
