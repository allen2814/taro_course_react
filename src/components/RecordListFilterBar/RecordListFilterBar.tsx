import { ScrollView, Text, View } from '@tarojs/components'

import {
  formatRecordListFilterLabel,
  RECORD_LIST_PAGE,
  type RecordListFilterOption,
} from '@/constants/recordListPage'

type RecordListFilterBarProps = {
  filters: readonly RecordListFilterOption[]
  activeFilterId: string
  manageLabel?: string
  showManage?: boolean
  onFilterChange: (filterId: string) => void
  onManageClick?: () => void
}

export function RecordListFilterBar({
  filters,
  activeFilterId,
  manageLabel = '管理',
  showManage = true,
  onFilterChange,
  onManageClick,
}: RecordListFilterBarProps) {
  const {
    filterGap,
    filterPaddingX,
    filterPaddingY,
    filterRadius,
    filterActiveBackground,
    filterInactiveBackground,
  } = RECORD_LIST_PAGE

  return (
    <View className='box-border flex w-full flex-row items-center'>
      <ScrollView scrollX className='min-w-0 flex-1' enableFlex>
        <View
          className='box-border flex flex-row items-center'
          style={{ gap: `${filterGap}px`, paddingRight: `${filterGap}px` }}
        >
          {filters.map((filter) => {
            const isActive = filter.id === activeFilterId
            return (
              <View
                key={filter.id}
                className='box-border flex shrink-0 flex-row items-center'
                style={{
                  padding: `${filterPaddingY}px ${filterPaddingX}px`,
                  borderRadius: `${filterRadius}px`,
                  backgroundColor: isActive ? filterActiveBackground : filterInactiveBackground,
                }}
                onClick={() => onFilterChange(filter.id)}
              >
                <Text
                  className={`text-[13px] leading-normal ${isActive ? 'font-bold text-[#f7f7f7]' : 'font-medium text-[#d0d0d0]'}`}
                >
                  {formatRecordListFilterLabel(filter)}
                </Text>
              </View>
            )
          })}
        </View>
      </ScrollView>
      {showManage ? (
        <Text
          className='box-border shrink-0 text-[13px] font-normal leading-normal text-[#8d8c91]'
          onClick={onManageClick}
        >
          {manageLabel}
        </Text>
      ) : null}
    </View>
  )
}
