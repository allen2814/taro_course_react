import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useMemo, useRef, useState } from 'react'

import { AssetGenerateOptionsSheet } from '@/components/AssetGenerateOptionsSheet/AssetGenerateOptionsSheet'
import { AssetParseDeleteConfirmPopup } from '@/components/AssetParseDeleteConfirmPopup/AssetParseDeleteConfirmPopup'
import { AssetParseManageSheet } from '@/components/AssetParseManageSheet/AssetParseManageSheet'
import { AssetParseSection } from '@/components/AssetParseSection/AssetParseSection'
import { AssetRedrawAllConfirmPopup } from '@/components/AssetRedrawAllConfirmPopup/AssetRedrawAllConfirmPopup'
import { AssetReparseConfirmPopup } from '@/components/AssetReparseConfirmPopup/AssetReparseConfirmPopup'
import { InsufficientPointsPopup } from '@/components/InsufficientPointsPopup/InsufficientPointsPopup'
import type { AssetGenerateOptionKey } from '@/constants/assetGenerateOptions'
import { ASSET_GENERATE_OPTIONS_SHEET } from '@/constants/assetGenerateOptions'
import { getAssetParseEditPath } from '@/constants/assetParseEdit'
import { getAssetParseTypeFromSectionKey } from '@/constants/assetParseCopy'
import {
  CREATE_STORY_ASSETS_STEP,
  type AssetParseListItem,
  type AssetParseSectionConfig,
} from '@/constants/createStoryAssets'
import { useInsufficientPoints } from '@/hooks/useInsufficientPoints'

type CreateStoryAssetsResultProps = {
  onReparse: () => void
}

type ManageTarget = AssetParseListItem & {
  sectionKey: string
}

function cloneSections(): AssetParseSectionConfig[] {
  return CREATE_STORY_ASSETS_STEP.sections.map((section) => ({
    ...section,
    items: section.items.map((item) => ({
      ...item,
      referenceReady: item.id === 'char-1',
    })),
  }))
}

function getProgressSteps(duration: number, stepCount: number) {
  const interval = duration / stepCount

  return Array.from({ length: stepCount }, (_, index) => ({
    at: Math.round(interval * (index + 1)),
    value: Math.min(99, Math.floor(((index + 1) / stepCount) * 100)),
  }))
}

export function CreateStoryAssetsResult({ onReparse }: CreateStoryAssetsResultProps) {
  const [sections, setSections] = useState(cloneSections)
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({})
  const [manageTarget, setManageTarget] = useState<ManageTarget | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ManageTarget | null>(null)
  const [generateOptionsVisible, setGenerateOptionsVisible] = useState(false)
  const [redrawAllConfirmVisible, setRedrawAllConfirmVisible] = useState(false)
  const [reparseConfirmVisible, setReparseConfirmVisible] = useState(false)
  const [isReferenceGenerating, setIsReferenceGenerating] = useState(false)
  const [generatingItemIds, setGeneratingItemIds] = useState<string[]>([])
  const [generatingProgress, setGeneratingProgress] = useState<Record<string, number>>({})
  const [generateSession, setGenerateSession] = useState(0)
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const {
    visible: insufficientPointsVisible,
    requiredPoints: insufficientRequiredPoints,
    remainingPoints,
    close: closeInsufficientPoints,
    tryRequirePoints,
  } = useInsufficientPoints()

  const totalCount = useMemo(
    () => sections.reduce((count, section) => count + section.items.length, 0),
    [sections],
  )
  const remainingCount = useMemo(() => {
    const pendingCount = sections.reduce(
      (count, section) => count + section.items.filter((item) => !item.referenceReady).length,
      0,
    )

    return pendingCount
  }, [sections])

  useEffect(() => {
    if (generateSession === 0 || generatingItemIds.length === 0) {
      return
    }

    setGeneratingProgress({})
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    const steps = getProgressSteps(referenceGenerateDuration, referenceGenerateProgressStepCount)
    steps.forEach((step) => {
      const timer = setTimeout(() => {
        setGeneratingProgress((prev) => {
          const next = { ...prev }
          generatingItemIds.forEach((id) => {
            next[id] = step.value
          })
          return next
        })
      }, step.at)
      timersRef.current.push(timer)
    })

    const completeTimer = setTimeout(() => {
      setSections((prev) =>
        prev.map((section) => ({
          ...section,
          items: section.items.map((item) =>
            generatingItemIds.includes(item.id) ? { ...item, referenceReady: true } : item,
          ),
        })),
      )
      setGeneratingProgress((prev) => {
        const next = { ...prev }
        generatingItemIds.forEach((id) => {
          next[id] = 100
        })
        return next
      })
      setGeneratingItemIds([])
      setIsReferenceGenerating(false)
    }, referenceGenerateDuration)
    timersRef.current.push(completeTimer)

    return () => {
      timersRef.current.forEach(clearTimeout)
      timersRef.current = []
    }
  }, [
    generateSession,
    generatingItemIds,
    referenceGenerateDuration,
    referenceGenerateProgressStepCount,
  ])

  const startGenerateRemaining = () => {
    const pendingIds = sections.flatMap((section) =>
      section.items.filter((item) => !item.referenceReady).map((item) => item.id),
    )

    if (pendingIds.length === 0) {
      void Taro.showToast({ title: '暂无待生成参考图', icon: 'none' })
      return
    }

    setIsReferenceGenerating(true)
    setGeneratingItemIds(pendingIds)
    setGenerateSession((prev) => prev + 1)
  }

  const {
    dividerToContentGap,
    paddingX,
    sectionGap,
    listToActionsGap,
    actionButtonGap,
    actionButtonWidth,
    actionButtonHeight,
    actionButtonPaddingY,
    actionButtonPaddingX,
    actionButtonRadius,
    actionButtonBackground,
    contentWidth,
    generateAllPoints,
    reparsePoints,
    referenceGeneratingButtonLabel,
    referenceGenerateDuration,
    referenceGenerateProgressStepCount,
    icons,
  } = CREATE_STORY_ASSETS_STEP

  const toggleSection = (key: string) => {
    setCollapsedMap((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleAdd = (section: AssetParseSectionConfig) => {
    void Taro.navigateTo({
      url: getAssetParseEditPath({
        type: getAssetParseTypeFromSectionKey(section.key),
        mode: 'create',
      }),
    })
  }

  const handleItemEdit = (sectionKey: string, item: AssetParseListItem) => {
    setManageTarget({ ...item, sectionKey })
  }

  const handleSheetEdit = () => {
    if (!manageTarget) {
      return
    }

    const target = manageTarget
    setManageTarget(null)
    void Taro.navigateTo({
      url: getAssetParseEditPath({
        id: target.id,
        type: target.type,
        mode: 'edit',
        name: target.name,
        description: target.description,
      }),
    })
  }

  const handleSheetDelete = () => {
    if (!manageTarget) {
      return
    }

    setDeleteTarget(manageTarget)
    setManageTarget(null)
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) {
      return
    }

    setSections((prev) =>
      prev.map((section) =>
        section.key === deleteTarget.sectionKey
          ? {
              ...section,
              items: section.items.filter((item) => item.id !== deleteTarget.id),
            }
          : section,
      ),
    )
    setDeleteTarget(null)
    void Taro.showToast({ title: '已删除', icon: 'none' })
  }

  const handleSelectGenerateOption = (key: AssetGenerateOptionKey) => {
    setGenerateOptionsVisible(false)

    if (key === 'redrawAll') {
      setRedrawAllConfirmVisible(true)
      return
    }

    tryRequirePoints(ASSET_GENERATE_OPTIONS_SHEET.generateRemainingPoints, startGenerateRemaining)
  }

  const handleConfirmRedrawAll = () => {
    setRedrawAllConfirmVisible(false)
    tryRequirePoints(ASSET_GENERATE_OPTIONS_SHEET.redrawAllPoints, () => {
      void Taro.showToast({ title: '确认重绘', icon: 'none' })
    })
  }

  const handleConfirmReparse = () => {
    setReparseConfirmVisible(false)
    tryRequirePoints(reparsePoints, onReparse)
  }

  return (
    <>
      <View
        className='box-border flex w-full flex-col'
        style={{
          marginTop: `${dividerToContentGap}px`,
          paddingLeft: `${paddingX}px`,
          paddingRight: `${paddingX}px`,
        }}
      >
        {sections.map((section, index) => (
          <View
            key={section.key}
            className='box-border w-full'
            style={index > 0 ? { marginTop: `${sectionGap}px` } : undefined}
          >
            <AssetParseSection
              title={section.title}
              addLabel={section.addLabel}
              items={section.items}
              collapsed={Boolean(collapsedMap[section.key])}
              generatingItemIds={generatingItemIds}
              generatingProgress={generatingProgress}
              onToggle={() => toggleSection(section.key)}
              onAdd={() => handleAdd(section)}
              onEdit={(item) => handleItemEdit(section.key, item)}
            />
          </View>
        ))}

        <View
          className='box-border flex w-full flex-col items-center'
          style={{ marginTop: `${listToActionsGap}px`, width: `${contentWidth}px` }}
        >
          <View
            className='box-border flex flex-row items-center justify-center'
            style={{
              width: `${actionButtonWidth}px`,
              height: `${actionButtonHeight}px`,
              padding: `${actionButtonPaddingY}px ${actionButtonPaddingX}px`,
              gap: '8px',
              borderRadius: `${actionButtonRadius}px`,
              backgroundColor: actionButtonBackground,
              opacity: isReferenceGenerating ? 0.5 : 1,
            }}
            onClick={() => {
              if (isReferenceGenerating) {
                return
              }

              tryRequirePoints(generateAllPoints, () => {
                setGenerateOptionsVisible(true)
              })
            }}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
              {isReferenceGenerating ? referenceGeneratingButtonLabel : '生成全部参考图'}
            </Text>
            {!isReferenceGenerating ? (
              <>
                <Image
                  className='block shrink-0'
                  style={{ width: `${icons.starSize}px`, height: `${icons.starSize}px` }}
                  src={icons.star}
                  mode='aspectFit'
                />
                <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
                  {generateAllPoints}
                </Text>
              </>
            ) : null}
          </View>

          <View
            className='box-border flex flex-row items-center justify-center border border-solid'
            style={{
              marginTop: `${actionButtonGap}px`,
              width: `${actionButtonWidth}px`,
              height: `${actionButtonHeight}px`,
              padding: `${actionButtonPaddingY}px ${actionButtonPaddingX}px`,
              gap: '8px',
              borderRadius: `${actionButtonRadius}px`,
              borderColor: actionButtonBackground,
            }}
            onClick={() => {
              tryRequirePoints(reparsePoints, () => {
                setReparseConfirmVisible(true)
              })
            }}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>重新解析</Text>
            <Image
              className='block shrink-0'
              style={{ width: `${icons.starSize}px`, height: `${icons.starSize}px` }}
              src={icons.star}
              mode='aspectFit'
            />
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
              {reparsePoints}
            </Text>
          </View>
        </View>
      </View>

      <AssetParseManageSheet
        visible={Boolean(manageTarget)}
        assetName={manageTarget?.name ?? ''}
        onClose={() => setManageTarget(null)}
        onEdit={handleSheetEdit}
        onDelete={handleSheetDelete}
      />

      <AssetParseDeleteConfirmPopup
        visible={Boolean(deleteTarget)}
        type={deleteTarget?.type ?? 'character'}
        name={deleteTarget?.name ?? ''}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <AssetGenerateOptionsSheet
        visible={generateOptionsVisible}
        totalCount={totalCount}
        remainingCount={remainingCount}
        onClose={() => setGenerateOptionsVisible(false)}
        onSelect={handleSelectGenerateOption}
      />

      <AssetRedrawAllConfirmPopup
        visible={redrawAllConfirmVisible}
        onClose={() => setRedrawAllConfirmVisible(false)}
        onConfirm={handleConfirmRedrawAll}
      />

      <AssetReparseConfirmPopup
        visible={reparseConfirmVisible}
        onClose={() => setReparseConfirmVisible(false)}
        onConfirm={handleConfirmReparse}
      />

      <InsufficientPointsPopup
        visible={insufficientPointsVisible}
        remainingPoints={remainingPoints}
        requiredPoints={insufficientRequiredPoints}
        onClose={closeInsufficientPoints}
      />
    </>
  )
}
