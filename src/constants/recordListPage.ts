import { CREATE_STORY_PAGE } from '@/constants/createStory'

export type RecordListFilterOption = {
  id: string
  label: string
  count?: number
}

export const RECORD_LIST_PAGE = {
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  headerToFilterGap: 20,
  filterToTipGap: 14,
  tipWidth: 335,
  filterGap: 8,
  filterPaddingY: 8,
  filterPaddingX: 15,
  filterRadius: 29,
  filterActiveBackground: '#6366F1',
  filterInactiveBackground: '#393939',
} as const

export function formatRecordListFilterLabel(option: RecordListFilterOption) {
  if (option.count === undefined) {
    return option.label
  }
  return `${option.label} ${option.count}`
}
