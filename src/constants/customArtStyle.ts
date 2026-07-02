import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'

export const CUSTOM_ART_STYLE_NAME_MAX_LENGTH = 20
export const CUSTOM_ART_STYLE_DESCRIPTION_MAX_LENGTH = 500

export const CUSTOM_ART_STYLE_PAGE = {
  path: '/subPackages/create/customStyle/index',
  title: '新建自定义风格',
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  headerToContentGap: 20,
  sectionGap: 24,
  contentWidth: CREATE_STORY_PAGE.contentWidth,
  fieldBackground: CREATE_STORY_PAGE.fieldBackground,
  fieldRadius: CREATE_STORY_PAGE.fieldRadius,
  nameFieldHeight: 52,
  nameFieldPadding: 16,
  namePlaceholder: '给这个风格取个名字吧~',
  descriptionFieldHeight: 170,
  descriptionFieldPaddingY: 12,
  descriptionFieldPaddingX: 16,
  descriptionPlaceholder: '描述你想要的美术风格，如：随机噪点、胶片质感、复古怀旧...',
  footerBottom: 50,
  confirmButtonHeight: 52,
  confirmButtonRadius: 26,
  confirmBackground: '#6366F1',
  cancelToConfirmGap: 16,
  nameEditPopup: {
    title: '编辑风格名称',
    placeholder: '给这个风格取个名字吧~',
    width: 343,
    paddingTop: 25,
    paddingX: 16,
    borderRadius: 16,
    background: '#242424',
    titleToInputGap: 16,
    inputToActionsGap: 20,
    inputBackground: '#1C1C1E',
    inputRadius: 12,
    inputHeight: 52,
    inputPaddingX: 16,
    buttonHeight: 46,
    buttonRadius: 24,
    buttonGap: 12,
    cancelBackground: '#393939',
    confirmBackground: '#6366F1',
  },
  descriptionEditPopup: {
    width: 343,
    height: 344,
    borderRadius: 16,
    background: '#242424',
    paddingTop: 16,
    paddingX: 16,
    paddingBottom: 16,
    bannerTitle: '编辑剧本输入',
    toolbarToTextareaGap: 8,
    textareaWidth: 311,
    textareaHeight: 210,
    textareaRadius: 12,
    textareaBorderColor: '#6366F1',
    textareaBackground: '#1C1C1E',
    textareaPaddingY: 12,
    textareaPaddingX: 16,
    textareaPlaceholder:
      '描述你想要的美术风格，如：随机噪点、胶片质感、复古怀旧..',
    confirmButtonRadius: 24,
    confirmBackground: '#6366F1',
    confirmToCountGap: 1,
    toolbarButtonGap: CREATE_STORY_SCRIPT_STEP.toolbarButtonGap,
    aiOptimizeWidth: CREATE_STORY_SCRIPT_STEP.aiOptimizeWidth,
    aiOptimizeHeight: CREATE_STORY_SCRIPT_STEP.aiOptimizeHeight,
    aiOptimizeDuration: CREATE_STORY_SCRIPT_STEP.aiOptimizeDuration,
    undoButtonSize: CREATE_STORY_SCRIPT_STEP.undoButtonSize,
    undoButtonGap: CREATE_STORY_SCRIPT_STEP.undoButtonGap,
    aiOptimizingBorderColor: CREATE_STORY_SCRIPT_STEP.aiOptimizingBorderColor,
    aiOptimizingShadow: CREATE_STORY_SCRIPT_STEP.aiOptimizingShadow,
    aiOptimizeOverlay: CREATE_STORY_SCRIPT_STEP.aiOptimizeOverlay,
    icons: CREATE_STORY_SCRIPT_STEP.icons,
  },
  exitConfirmPopup: {
    width: 280,
    minHeight: 150,
    borderRadius: 16,
    background: '#242424',
    paddingY: 22,
    paddingX: 16,
    title: '退出创建？',
    description: '您已填写风格内容，是否保存本风格？',
    buttonGap: 12,
    buttonHeight: 42,
    buttonRadius: 24,
    discardBackground: '#393939',
    saveBackground: '#6366F1',
    discardLabel: '放弃新建',
    saveLabel: '保存并退出',
  },
} as const

export function simulateAiStyleDescriptionOptimize(content: string) {
  const trimmed = content.trim()
  if (!trimmed) {
    return content
  }

  const normalized = trimmed
    .split(/[，,、\n]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .join('、')

  if (normalized.includes('[优化]')) {
    return normalized
  }

  return `${normalized}；[优化] 已润色美术风格描述，便于后续画面生成识别。`
}
