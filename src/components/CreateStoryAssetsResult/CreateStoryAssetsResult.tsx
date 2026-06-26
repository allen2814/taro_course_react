import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'

import { AssetParseDeleteConfirmPopup } from '@/components/AssetParseDeleteConfirmPopup/AssetParseDeleteConfirmPopup'
import { AssetParseManageSheet } from '@/components/AssetParseManageSheet/AssetParseManageSheet'
import { AssetParseSection } from '@/components/AssetParseSection/AssetParseSection'
import { getAssetParseEditPath } from '@/constants/assetParseEdit'
import { getAssetParseTypeFromSectionKey } from '@/constants/assetParseCopy'
import {
  CREATE_STORY_ASSETS_STEP,
  type AssetParseListItem,
  type AssetParseSectionConfig,
} from '@/constants/createStoryAssets'

type CreateStoryAssetsResultProps = {
  onGenerateAll: () => void
  onReparse: () => void
}

type ManageTarget = AssetParseListItem & {
  sectionKey: string
}

function cloneSections(): AssetParseSectionConfig[] {
  return CREATE_STORY_ASSETS_STEP.sections.map((section) => ({
    ...section,
    items: section.items.map((item) => ({ ...item })),
  }))
}

export function CreateStoryAssetsResult({ onGenerateAll, onReparse }: CreateStoryAssetsResultProps) {
  const [sections, setSections] = useState(cloneSections)
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({})
  const [manageTarget, setManageTarget] = useState<ManageTarget | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ManageTarget | null>(null)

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
            }}
            onClick={onGenerateAll}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
              生成全部参考图
            </Text>
            <Image
              className='block shrink-0'
              style={{ width: `${icons.starSize}px`, height: `${icons.starSize}px` }}
              src={icons.star}
              mode='aspectFit'
            />
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>
              {generateAllPoints}
            </Text>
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
            onClick={onReparse}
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
    </>
  )
}
