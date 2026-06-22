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
  maxLength: 5000,
  toolbarButtonGap: 8,
  aiOptimizeWidth: 73,
  aiOptimizeHeight: 29,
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
      'http://oss-api-audio.zuidie.net/h5/drama/c532b0665be950e868a87e3610bf3879/17b8e69328df6c93570b40dd9b7785b0.png',
    analyzeDisabled:
      'http://oss-api-audio.zuidie.net/h5/drama/0c2fc560fbc9014995c7da59d8ba3e5c/707e3435a4d4af9fbdc669c61d8cc86a.png',
    analyzeActive:
      'http://oss-api-audio.zuidie.net/h5/drama/cc6ec63552e8c7377e0529d22865569d/871646e335caf0a889b2174818aa2f91.png',
  },
} as const
