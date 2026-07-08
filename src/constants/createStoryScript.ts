import { CREATE_STORY_PAGE } from '@/constants/createStory'

export const CREATE_STORY_SCRIPT_STEP = {
  dividerToContentGap: CREATE_STORY_PAGE.dividerToContentGap,
  paddingX: 16,
  toolbarToTextareaGap: 16,
  textareaHeight: 260,
  textareaPaddingY: 12,
  textareaPaddingX: 16,
  tipGap: 20,
  footerBottom: 46,
  prevButtonWidth: 136,
  prevButtonHeight: 52,
  prevButtonRadius: 26,
  prevButtonBorderColor: '#6366F1',
  analyzeButtonWidth: 191,
  analyzeButtonHeight: 52,
  analyzePoints: 5,
  maxLength: 5000,
  toolbarButtonGap: 8,
  aiOptimizeWidth: 73,
  aiOptimizeHeight: 29,
  aiOptimizeDuration: 5000,
  undoButtonSize: 29,
  undoButtonGap: 10,
  loadingGifSize: 310,
  aiOptimizeOverlay: {
    dotCount: 9,
    dotSizeMin: 4,
    dotSizeMax: 14,
    dotEdgeInset: 12,
    dotRingBandWidth: 22,
    dotSectorFill: 0.98,
    dotAngleWander: 0.72,
    dotFloatMargin: 8,
    dotFloatDurationMs: 3200,
    progressTickMs: 500,
    layoutSeed: 20240618,
    maskColor: 'rgba(36, 36, 36, 0.72)',
  },
  aiOptimizingBorderColor: '#E6DBC7',
  aiOptimizingShadow: '0 0 3.3px 0 #FFF',
  undoConfirmWidth: 280,
  undoConfirmHeight: 128,
  undoConfirmRadius: 16,
  undoConfirmBackground: '#242424',
  undoConfirmPaddingY: 22,
  undoConfirmPaddingX: 16,
  undoConfirmButtonGap: 12,
  undoConfirmCancelBackground: '#393939',
  undoConfirmConfirmBackground: '#6366F1',
  undoConfirmButtonRadius: 24,
  undoConfirmConfirmWidth: 118,
  placeholder: `请输入或粘贴您的剧本内容...
例如：
[场景] 午后，宁静的咖啡馆
[人物] 苏晴，眼神忧郁，搅动着咖啡
[对白] 苏晴：有些事情，注定无法回头。`,
  tip: {
    prefix: '提示：',
    prefixColor: '#d0d0d0',
    content: '清晰的角色动作描写和对白区分能显著提高后续分镜生成的准确度。',
    contentColor: '#6b7280',
  },
  icons: {
    aiOptimize:
      'https://oss-api-audio.zuidie.net/h5/drama/c532b0665be950e868a87e3610bf3879/17b8e69328df6c93570b40dd9b7785b0.png',
    aiOptimizing:
      'https://oss-api-audio.zuidie.net/h5/drama/1c70f09fe6727377f3e295dec48932c3/414f5b71edda9930165d0b12b4b6cd19.png',
    aiOptimizeUndo:
      'https://oss-api-audio.zuidie.net/h5/drama/95470bf554f739b6835092280595307d/725688570c7a28c6ea967824802d4c45.png',
    analyzeDisabled:
      'https://oss-api-audio.zuidie.net/h5/drama/0c2fc560fbc9014995c7da59d8ba3e5c/707e3435a4d4af9fbdc669c61d8cc86a.png',
    analyzeActive:
      'https://oss-api-audio.zuidie.net/h5/drama/cc6ec63552e8c7377e0529d22865569d/871646e335caf0a889b2174818aa2f91.png',
  },
} as const

export function simulateAiScriptOptimize(content: string) {
  const trimmed = content.trim()
  if (!trimmed) {
    return content
  }

  const normalized = trimmed
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')

  if (normalized.includes('[优化]')) {
    return normalized
  }

  return `${normalized}\n\n[优化] 已润色场景与对白结构，便于后续分镜识别。`
}
