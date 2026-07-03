import { Image, Text, View } from '@tarojs/components'

import { StarPointsLabel } from '@/components/StarPointsLabel/StarPointsLabel'
import {
  ASSET_GENERATE_OPTIONS_SHEET,
  type AssetGenerateOptionKey,
} from '@/constants/assetGenerateOptions'

type AssetGenerateOptionsSheetProps = {
  visible: boolean
  totalCount: number
  remainingCount: number
  onClose: () => void
  onSelect: (key: AssetGenerateOptionKey) => void
}

function GenerateRemainingDescription() {
  const { titleToDescGap, descriptionMutedColor, descriptionHighlightColor } =
    ASSET_GENERATE_OPTIONS_SHEET
  const mutedStyle = {
    color: descriptionMutedColor,
  }
  const highlightStyle = {
    color: descriptionHighlightColor,
  }

  return (
    <Text
      className='block self-stretch text-[11px] font-normal leading-normal'
      style={{ marginTop: `${titleToDescGap}px` }}
    >
      <Text className='text-[11px] font-normal leading-normal' style={mutedStyle}>
        仅针对
      </Text>
      <Text className='text-[11px] font-normal leading-normal' style={highlightStyle}>
        失败、待生成
      </Text>
      <Text className='text-[11px] font-normal leading-normal' style={mutedStyle}>
        项进行生成，不会对
      </Text>
      <Text className='text-[11px] font-normal leading-normal' style={highlightStyle}>
        已完成、生成中
      </Text>
      <Text className='text-[11px] font-normal leading-normal' style={mutedStyle}>
        的资产参考图进行修改。
      </Text>
    </Text>
  )
}

function GenerateOptionCard({
  optionKey,
  icon,
  title,
  points,
  description,
  onClick,
}: {
  optionKey: AssetGenerateOptionKey
  icon: string
  title: string
  points: number
  description?: string
  onClick: () => void
}) {
  const {
    optionPaddingY,
    optionPaddingX,
    optionRadius,
    optionBackground,
    optionIconSize,
    optionIconGap,
    titleToDescGap,
    starSize,
    starIcon,
    descriptionMutedColor,
  } = ASSET_GENERATE_OPTIONS_SHEET

  return (
    <View
      className='box-border flex w-full flex-row items-center self-stretch'
      style={{
        padding: `${optionPaddingY}px ${optionPaddingX}px`,
        gap: `${optionIconGap}px`,
        borderRadius: `${optionRadius}px`,
        backgroundColor: optionBackground,
      }}
      onClick={onClick}
    >
      <Image
        className='block shrink-0'
        style={{ width: `${optionIconSize}px`, height: `${optionIconSize}px` }}
        src={icon}
        mode='aspectFit'
      />
      <View className='box-border min-w-0 flex-1'>
        <View className='box-border flex w-full flex-row items-center justify-between'>
          <Text className='min-w-0 flex-1 text-[13px] font-medium leading-normal text-[#f7f7f7]'>
            {title}
          </Text>
          <View className='box-border flex shrink-0 flex-row items-center' style={{ gap: '4px' }}>
            <StarPointsLabel
              label={String(points)}
              starIcon={starIcon}
              starSize={starSize}
              gap={4}
              textClassName='text-[13px] font-medium leading-none text-[#f7f7f7]'
            />
          </View>
        </View>
        {optionKey === 'generateRemaining' ? (
          <GenerateRemainingDescription />
        ) : (
          <Text
            className='block self-stretch text-[11px] font-normal leading-normal'
            style={{ marginTop: `${titleToDescGap}px`, color: descriptionMutedColor }}
          >
            {description}
          </Text>
        )}
      </View>
    </View>
  )
}

export function AssetGenerateOptionsSheet({
  visible,
  totalCount,
  remainingCount,
  onClose,
  onSelect,
}: AssetGenerateOptionsSheetProps) {
  const sheet = ASSET_GENERATE_OPTIONS_SHEET

  if (!visible) {
    return null
  }

  const optionMeta = {
    redrawAll: {
      count: totalCount,
      points: sheet.redrawAllPoints,
    },
    generateRemaining: {
      count: remainingCount,
      points: sheet.generateRemainingPoints,
    },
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
          生成选项
        </Text>

        <View
          className='box-border flex w-full flex-col self-stretch'
          style={{ marginTop: `${sheet.titleToOptionsGap}px` }}
        >
          {sheet.options.map((option, index) => {
            const meta = optionMeta[option.key]

            return (
              <View
                key={option.key}
                style={index > 0 ? { marginTop: `${sheet.optionGap}px` } : undefined}
              >
                <GenerateOptionCard
                  optionKey={option.key}
                  icon={option.icon}
                  title={`${option.titlePrefix}(${meta.count})`}
                  points={meta.points}
                  description={'description' in option ? option.description : undefined}
                  onClick={() => onSelect(option.key)}
                />
              </View>
            )
          })}
        </View>

        <View
          className='box-border flex flex-row items-center justify-center'
          style={{
            marginTop: `${sheet.optionToCancelGap}px`,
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
