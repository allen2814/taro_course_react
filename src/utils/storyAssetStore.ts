import Taro from '@tarojs/taro'

import type { AssetListItem } from '@/constants/assetsPage'
import { ASSETS_PAGE, MOCK_ASSET_ITEMS } from '@/constants/assetsPage'
import { DEFAULT_ART_STYLE, getArtStyleById, type VideoAspectRatio } from '@/constants/createStory'
import { STORY_CREATE_PAGE } from '@/constants/pageHeader'
import type { CreateStoryPersistState, StoryAssetDraft } from '@/types/storyAsset'

const STORAGE_KEY = 'story_asset_drafts_v1'
const MOCK_IDS = new Set(MOCK_ASSET_ITEMS.map((item) => item.id))

const ASPECT_LABEL: Record<VideoAspectRatio, string> = {
  portrait: '9:16',
  landscape: '16:9',
}

function readDraftMap(): Record<string, StoryAssetDraft> {
  const raw = Taro.getStorageSync(STORAGE_KEY)
  return raw && typeof raw === 'object' ? (raw as Record<string, StoryAssetDraft>) : {}
}

function writeDraftMap(map: Record<string, StoryAssetDraft>) {
  Taro.setStorageSync(STORAGE_KEY, map)
}

export function createStoryAssetId() {
  return `asset-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function getCreateStoryPath(assetId: string) {
  return `${STORY_CREATE_PAGE.path}?assetId=${encodeURIComponent(assetId)}`
}

function createDefaultDraft(id: string, patch?: Partial<StoryAssetDraft>): StoryAssetDraft {
  return {
    id,
    activeStep: 0,
    maxCompletedStep: -1,
    filmName: '',
    aspectRatio: 'portrait',
    artStyleId: DEFAULT_ART_STYLE.id,
    scriptContent: '',
    assetsParsed: false,
    assetsParseKey: 0,
    storyboardGenerated: false,
    storyboardGenerateKey: 0,
    filmComposed: false,
    hasNewStoryboardsSinceCompose: false,
    previewGenerateKey: 0,
    previewSynthesized: false,
    mode: 'step',
    updatedAt: Date.now(),
    ...patch,
  }
}

/** 现有 mock 资产默认进度（仅编辑时无本地草稿时生效） */
const MOCK_DRAFT_SEEDS: Record<string, Partial<StoryAssetDraft>> = {
  '1': { activeStep: 0, maxCompletedStep: -1, filmName: '未命名短片' },
  '2': { activeStep: 2, maxCompletedStep: 1, filmName: '未命名短片', assetsParsed: true },
  '3': {
    activeStep: 4,
    maxCompletedStep: 4,
    filmName: '未命名短片',
    assetsParsed: true,
    storyboardGenerated: true,
    filmComposed: true,
    previewSynthesized: true,
  },
}

function getStatusLabel(draft: StoryAssetDraft) {
  if (draft.previewSynthesized) {
    return '已完成'
  }
  if (draft.storyboardGenerated || draft.activeStep >= 3) {
    return '制作中'
  }
  return '准备中'
}

function formatUpdatedLabel(updatedAt: number) {
  const diff = Date.now() - updatedAt
  if (diff < 60_000) {
    return '更新于刚刚'
  }
  if (diff < 86_400_000) {
    return '更新于今天'
  }
  if (diff < 172_800_000) {
    return '更新于昨天'
  }
  return '更新于近期'
}

export function draftToListItem(draft: StoryAssetDraft): AssetListItem {
  const style = getArtStyleById(draft.artStyleId).label
  return {
    id: draft.id,
    title: draft.filmName.trim() || '未命名短片',
    meta: `${style} · ${ASPECT_LABEL[draft.aspectRatio]} · ${getStatusLabel(draft)}`,
    updatedLabel: formatUpdatedLabel(draft.updatedAt),
    updatedAt: draft.updatedAt,
    cover: ASSETS_PAGE.defaultCover,
  }
}

export function shouldPersistStoryDraft(state: CreateStoryPersistState, assetId: string) {
  return state.filmName.trim().length > 0 || MOCK_IDS.has(assetId) || state.activeStep > 0
}

export function getStoryAspectLabel(aspectRatio: VideoAspectRatio) {
  return ASPECT_LABEL[aspectRatio]
}

export function isStoryAssetCompleted(assetId: string) {
  return loadStoryDraft(assetId).previewSynthesized
}

export function loadStoryDraft(assetId: string): StoryAssetDraft {
  const stored = readDraftMap()[assetId]
  if (stored) {
    return stored
  }
  return createDefaultDraft(assetId, MOCK_DRAFT_SEEDS[assetId])
}

export function saveStoryDraft(assetId: string, state: CreateStoryPersistState) {
  const draft = createDefaultDraft(assetId, {
    ...state,
    id: assetId,
    updatedAt: Date.now(),
  })
  const map = readDraftMap()
  map[assetId] = draft
  writeDraftMap(map)
}

export function removeStoryDraft(assetId: string) {
  const map = readDraftMap()
  delete map[assetId]
  writeDraftMap(map)
}

export function listStoryAssetItems(): AssetListItem[] {
  const map = readDraftMap()
  const mockItems = MOCK_ASSET_ITEMS.map((item) =>
    map[item.id] ? draftToListItem(map[item.id]) : item,
  )
  const extraItems = Object.values(map)
    .filter((draft) => !MOCK_IDS.has(draft.id))
    .map(draftToListItem)
  return [...mockItems, ...extraItems]
}

export function getStoryAssetListItem(assetId: string): AssetListItem | undefined {
  const map = readDraftMap()
  if (map[assetId]) {
    return draftToListItem(map[assetId])
  }
  return MOCK_ASSET_ITEMS.find((item) => item.id === assetId)
}

export function draftStateFromStoryAsset(draft: StoryAssetDraft): CreateStoryPersistState {
  const { id: _id, mode: _mode, updatedAt: _updatedAt, ...state } = draft
  return state
}
