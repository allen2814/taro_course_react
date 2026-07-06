import Taro, { useUnload } from '@tarojs/taro'
import { useCallback, useRef, useState } from 'react'

import type { CreateStoryPersistState } from '@/types/storyAsset'
import {
  createStoryAssetId,
  draftStateFromStoryAsset,
  loadStoryDraft,
  saveStoryDraft,
  shouldPersistStoryDraft,
} from '@/utils/storyAssetStore'

export function useCreateStoryPersist() {
  const [assetId] = useState(() => {
    const id = Taro.getCurrentInstance().router?.params?.assetId
    return typeof id === 'string' && id ? id : createStoryAssetId()
  })
  const [initialDraft] = useState(() => loadStoryDraft(assetId))
  const stateRef = useRef<CreateStoryPersistState>(draftStateFromStoryAsset(initialDraft))

  const syncPersistState = useCallback((state: CreateStoryPersistState) => {
    stateRef.current = state
  }, [])

  const persistNow = useCallback(() => {
    if (shouldPersistStoryDraft(stateRef.current, assetId)) {
      saveStoryDraft(assetId, stateRef.current)
    }
  }, [assetId])

  useUnload(() => {
    persistNow()
  })

  return {
    assetId,
    initialDraft,
    syncPersistState,
    persistNow,
  }
}
