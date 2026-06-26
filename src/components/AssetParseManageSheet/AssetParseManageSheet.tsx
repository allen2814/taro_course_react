import { Image, Text, View } from '@tarojs/components'

import { ASSET_PARSE_MANAGE_SHEET } from '@/constants/assetParseManage'

type AssetParseManageSheetProps = {
  visible: boolean
  assetName: string
  onClose: () => void
  onEdit: () => void
  onDelete: () => void
}

function ManageActionRow({
  icon,
  label,
  onClick,
}: {
  icon: string
  label: string
  onClick: () => void
}) {
  const {
    actionPaddingY,
    actionPaddingX,
    actionRadius,
    actionBackground,
    actionIconSize,
    actionIconGap,
  } = ASSET_PARSE_MANAGE_SHEET

  return (
    <View
      className='box-border flex w-full flex-row items-center self-stretch'
      style={{
        padding: `${actionPaddingY}px ${actionPaddingX}px`,
        gap: `${actionIconGap}px`,
        borderRadius: `${actionRadius}px`,
        backgroundColor: actionBackground,
      }}
      onClick={onClick}
    >
      <Image
        className='block shrink-0'
        style={{ width: `${actionIconSize}px`, height: `${actionIconSize}px` }}
        src={icon}
        mode='aspectFit'
      />
      <Text className='text-[13px] font-medium leading-normal text-[#f7f7f7]'>{label}</Text>
    </View>
  )
}

export function AssetParseManageSheet({
  visible,
  assetName,
  onClose,
  onEdit,
  onDelete,
}: AssetParseManageSheetProps) {
  const sheet = ASSET_PARSE_MANAGE_SHEET

  if (!visible) {
    return null
  }

  return (
    <View className='fixed inset-0 z-[9999] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-center'
        style={{
          width: `${sheet.width}px`,
          maxWidth: '100%',
          paddingTop: `${sheet.paddingTop}px`,
          paddingLeft: `${sheet.paddingX}px`,
          paddingRight: `${sheet.paddingX}px`,
          paddingBottom: `${sheet.paddingBottom}px`,
          borderTopLeftRadius: `${sheet.borderRadiusTop}px`,
          borderTopRightRadius: `${sheet.borderRadiusTop}px`,
          backgroundColor: sheet.background,
        }}
        catchMove
      >
        <Text className='self-stretch text-center text-[17px] font-medium leading-normal text-[#f7f7f7]'>
          管理资产
        </Text>
        <Text
          className='self-stretch text-center text-[13px] font-normal leading-normal text-[#8d8c91]'
          style={{ marginTop: `${sheet.titleToNameGap}px` }}
        >
          正在操作资产：{assetName}
        </Text>

        <View
          className='box-border flex w-full flex-col self-stretch'
          style={{ marginTop: `${sheet.nameToActionsGap}px` }}
        >
          <ManageActionRow icon={sheet.icons.edit} label='编辑' onClick={onEdit} />
          <View style={{ marginTop: `${sheet.actionGap}px` }}>
            <ManageActionRow icon={sheet.icons.delete} label='删除' onClick={onDelete} />
          </View>
        </View>

        <View
          className='box-border flex flex-row items-center justify-center'
          style={{
            marginTop: `${sheet.actionToCancelGap}px`,
            width: `${sheet.cancelWidth}px`,
            padding: `${sheet.cancelPaddingY}px ${sheet.cancelPaddingX}px`,
            borderRadius: `${sheet.cancelRadius}px`,
            backgroundColor: sheet.cancelBackground,
          }}
          onClick={onClose}
        >
          <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>取消</Text>
        </View>
      </View>
    </View>
  )
}
