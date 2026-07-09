import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'

import { CreateStoryStoryboardList } from '@/components/CreateStoryStoryboardList/CreateStoryStoryboardList'
import { StoryboardItemActionSheet } from '@/components/StoryboardItemActionSheet/StoryboardItemActionSheet'
import {
  CREATE_STORY_STORYBOARD_STEP,
  type StoryboardItemActionKey,
  type StoryboardListItem,
} from '@/constants/createStoryStoryboard'
import { getStoryboardEditorPath } from '@/constants/storyboardEditor'

function getProgressSteps(duration: number, stepCount: number) {
  const interval = duration / stepCount

  return Array.from({ length: stepCount }, (_, index) => ({
    at: Math.round(interval * (index + 1)),
    value: Math.min(99, Math.floor(((index + 1) / stepCount) * 100)),
  }))
}

function createNewStoryboardItem(): StoryboardListItem {
  return {
    id: `storyboard-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    index: 0,
    title: '新分镜',
    script: '剧本内容内容内容剧本内容内容内容剧本内容内容内容剧本内容内容内容',
    isNew: true,
  }
}

function reindexStoryboardItems(items: StoryboardListItem[]) {
  return items.map((item, index) => ({ ...item, index: index + 1 }))
}

type CreateStoryStoryboardStepProps = {
  generateKey?: number
  generated?: boolean
  onGeneratingComplete?: () => void
  onRegenerate?: () => void
  onStoryboardChanged?: () => void
}

export function CreateStoryStoryboardStep({
  generateKey = 0,
  generated = false,
  onGeneratingComplete,
  onRegenerate,
  onStoryboardChanged,
}: CreateStoryStoryboardStepProps) {
  const [progress, setProgress] = useState(generated ? 100 : 0)
  const [isGenerating, setIsGenerating] = useState(!generated)
  const [items, setItems] = useState<StoryboardListItem[]>(() => [
    ...CREATE_STORY_STORYBOARD_STEP.mockItems,
  ])
  const [isReorderMode, setIsReorderMode] = useState(false)
  const [actionTarget, setActionTarget] = useState<StoryboardListItem | null>(null)
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const onGeneratingCompleteRef = useRef(onGeneratingComplete)

  onGeneratingCompleteRef.current = onGeneratingComplete

  const {
    paddingX,
    animationWidth,
    animationHeight,
    animationImage,
    animationToProgressGap,
    progressToTipGap,
    progressLabel,
    progressTip,
    generatingDuration,
    progressStepCount,
    footerAreaHeight,
  } = CREATE_STORY_STORYBOARD_STEP

  useEffect(() => {
    if (generated) {
      setIsGenerating(false)
      setProgress(100)
      return
    }

    setIsGenerating(true)
    setProgress(0)
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    const steps = getProgressSteps(generatingDuration, progressStepCount)
    steps.forEach((step) => {
      const timer = setTimeout(() => {
        setProgress(step.value)
      }, step.at)
      timersRef.current.push(timer)
    })

    const completeTimer = setTimeout(() => {
      setProgress(100)
      setIsGenerating(false)
      onGeneratingCompleteRef.current?.()
    }, generatingDuration)
    timersRef.current.push(completeTimer)

    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [generateKey, generated, generatingDuration, progressStepCount])

  const handleSelectAction = (action: StoryboardItemActionKey) => {
    const labels: Record<StoryboardItemActionKey, string> = {
      insertAbove: '向上插入分镜',
      insertBelow: '向下插入分镜',
      edit: '编辑分镜',
      delete: '删除',
    }

    if (!actionTarget) {
      return
    }

    if (action === 'edit') {
      void Taro.navigateTo({
        url: getStoryboardEditorPath({ index: actionTarget.index, title: actionTarget.title }),
      })
      return
    }

    if (action === 'delete') {
      setItems((prev) => reindexStoryboardItems(prev.filter((item) => item.id !== actionTarget.id)))
      onStoryboardChanged?.()
    } else if (action === 'insertAbove' || action === 'insertBelow') {
      setItems((prev) => {
        const targetIndex = prev.findIndex((item) => item.id === actionTarget.id)
        if (targetIndex < 0) {
          return prev
        }

        const next = [...prev]
        const insertIndex = action === 'insertAbove' ? targetIndex : targetIndex + 1
        next.splice(insertIndex, 0, createNewStoryboardItem())
        return reindexStoryboardItems(next)
      })
      onStoryboardChanged?.()
    }

    void Taro.showToast({ title: labels[action], icon: 'none' })
  }

  const handleMoveItem = (item: StoryboardListItem, direction: 'up' | 'down') => {
    setItems((prev) => {
      const currentIndex = prev.findIndex((entry) => entry.id === item.id)
      if (currentIndex < 0) {
        return prev
      }

      const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1
      if (targetIndex < 0 || targetIndex >= prev.length) {
        return prev
      }

      const next = [...prev]
      ;[next[currentIndex], next[targetIndex]] = [next[targetIndex], next[currentIndex]]
      return reindexStoryboardItems(next)
    })
  }

  const handleSaveReorder = () => {
    setIsReorderMode(false)
    void Taro.showToast({ title: '顺序已保存', icon: 'none' })
  }

  if (!isGenerating) {
    return (
      <>
        <CreateStoryStoryboardList
          items={items}
          isReorderMode={isReorderMode}
          onEnterReorder={() => {
            setActionTarget(null)
            setIsReorderMode(true)
          }}
          onSaveReorder={handleSaveReorder}
          onEditor={() => {
            const target = items[0]
            if (!target) {
              return
            }

            void Taro.navigateTo({
              url: getStoryboardEditorPath({ index: target.index, title: target.title }),
            })
          }}
          onItemMore={isReorderMode ? undefined : setActionTarget}
          onMoveItem={handleMoveItem}
          onRegenerate={onRegenerate}
        />
        <StoryboardItemActionSheet
          visible={Boolean(actionTarget) && !isReorderMode}
          onClose={() => setActionTarget(null)}
          onSelect={handleSelectAction}
        />
      </>
    )
  }

  return (
    <View
      className='box-border flex w-full flex-col items-center justify-center'
      style={{
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
        minHeight: `calc(100vh - ${footerAreaHeight}px)`,
      }}
    >
      <Image
        className='block'
        style={{ width: `${animationWidth}px`, height: `${animationHeight}px` }}
        src={animationImage}
        mode='aspectFit'
      />
      <Text
        className='text-center text-[13px] font-medium leading-normal text-[#f7f7f7]'
        style={{ marginTop: `${animationToProgressGap}px` }}
      >
        {progressLabel} {progress}%
      </Text>
      <Text
        className='text-center text-[11px] font-normal leading-normal text-[#8d8c91]'
        style={{ marginTop: `${progressToTipGap}px` }}
      >
        {progressTip}
      </Text>
    </View>
  )
}
