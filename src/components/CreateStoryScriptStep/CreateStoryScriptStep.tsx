import { Image, Text, Textarea, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { Banner } from '@/components/Banner/Banner'
import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'

type CreateStoryScriptStepProps = {
  scriptContent: string
  onScriptChange: (value: string) => void
}

export function CreateStoryScriptStep({ scriptContent, onScriptChange }: CreateStoryScriptStepProps) {
  const {
    dividerToContentGap,
    paddingX,
    toolbarToTextareaGap,
    textareaHeight,
    textareaPaddingY,
    textareaPaddingX,
    tipGap,
    maxLength,
    toolbarButtonGap,
    aiOptimizeWidth,
    aiOptimizeHeight,
    placeholder,
    tip,
    icons,
  } = CREATE_STORY_SCRIPT_STEP

  const { contentWidth, fieldRadius, fieldBackground } = CREATE_STORY_PAGE

  const handleQuickPaste = () => {
    void Taro.getClipboardData({
      success: (result) => {
        const pasted = result.data?.trim()
        if (!pasted) {
          void Taro.showToast({ title: '剪贴板为空', icon: 'none' })
          return
        }
        onScriptChange(pasted.slice(0, maxLength))
      },
      fail: () => {
        void Taro.showToast({ title: '粘贴失败', icon: 'none' })
      },
    })
  }

  const handleClear = () => {
    onScriptChange('')
  }

  const handleAiOptimize = () => {
    void Taro.showToast({ title: 'AI优化即将上线', icon: 'none' })
  }

  return (
    <View
      className='box-border w-full'
      style={{
        marginTop: `${dividerToContentGap}px`,
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
      }}
    >
      <Banner title='编辑剧本输入' />

      <View className='box-border flex w-full flex-row items-center justify-between'>
        <View className='box-border flex flex-row items-center' style={{ gap: `${toolbarButtonGap}px` }}>
          <View
            className='box-border flex items-center rounded-[29px] px-[12px] py-[6px]'
            style={{ backgroundColor: fieldBackground }}
            onClick={handleQuickPaste}
          >
            <Text className='text-[11px] font-normal leading-normal text-[#d0d0d0]'>快捷粘贴</Text>
          </View>
          <View
            className='box-border flex items-center rounded-[29px] px-[12px] py-[6px] bg-[#2D2D2D]'
            onClick={handleClear}
          >
            <Text className='text-[11px] font-normal leading-normal text-[#8d8c91]'>清空</Text>
          </View>
        </View>
        <Image
          className='block shrink-0'
          style={{ width: `${aiOptimizeWidth}px`, height: `${aiOptimizeHeight}px` }}
          src={icons.aiOptimize}
          mode='aspectFit'
          onClick={handleAiOptimize}
        />
      </View>

      <View
        className='relative box-border'
        style={{
          width: `${contentWidth}px`,
          height: `${textareaHeight}px`,
          marginTop: `${toolbarToTextareaGap}px`,
          borderRadius: `${fieldRadius}px`,
          backgroundColor: fieldBackground,
          paddingTop: `${textareaPaddingY}px`,
          paddingBottom: `${textareaPaddingY}px`,
          paddingLeft: `${textareaPaddingX}px`,
          paddingRight: `${textareaPaddingX}px`,
          boxSizing: 'border-box',
        }}
      >
        <Textarea
          className='box-border w-full text-[13px] font-normal leading-[20.8px] text-[#f7f7f7]'
          style={{
            height: `${textareaHeight - textareaPaddingY * 2 - 24}px`,
          }}
          placeholder={placeholder}
          placeholderClass='text-[13px] font-normal leading-[20.8px] text-[#a5a5a5]'
          value={scriptContent}
          maxlength={maxLength}
          onInput={(event) => onScriptChange(event.detail.value)}
        />
        <Text className='absolute bottom-[12px] right-[16px] text-[13px] font-normal leading-[20.8px] text-[#a5a5a5]'>
          {scriptContent.length}/{maxLength} 字
        </Text>
      </View>

      <View className='box-border w-full' style={{ marginTop: `${tipGap}px` }}>
        <Text className='text-[13px] font-normal leading-normal' style={{ color: tip.prefixColor }}>
          {tip.prefix}
          <Text style={{ color: tip.contentColor }}>{tip.content}</Text>
        </Text>
      </View>
    </View>
  )
}
