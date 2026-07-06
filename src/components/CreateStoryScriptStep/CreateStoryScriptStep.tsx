import { Image, Text, Textarea, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'

import { AiOptimizeOverlay } from '@/components/AiOptimizeOverlay/AiOptimizeOverlay'
import { Banner } from '@/components/Banner/Banner'
import { ScriptAiUndoConfirmPopup } from '@/components/ScriptAiUndoConfirmPopup/ScriptAiUndoConfirmPopup'
import { getAiOptimizeOverlaySize } from '@/constants/aiOptimizeOverlay'
import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_SCRIPT_STEP, simulateAiScriptOptimize } from '@/constants/createStoryScript'

type CreateStoryScriptStepProps = {
  scriptContent: string
  onScriptChange: (value: string) => void
}

type AiOptimizeStatus = 'idle' | 'optimizing' | 'optimized'

export function CreateStoryScriptStep({ scriptContent, onScriptChange }: CreateStoryScriptStepProps) {
  const [aiStatus, setAiStatus] = useState<AiOptimizeStatus>('idle')
  const [contentBeforeOptimize, setContentBeforeOptimize] = useState('')
  const [undoConfirmVisible, setUndoConfirmVisible] = useState(false)
  const [clearConfirmVisible, setClearConfirmVisible] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)
  const [optimizeSession, setOptimizeSession] = useState(0)
  const optimizeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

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
    aiOptimizeDuration,
    undoButtonSize,
    undoButtonGap,
    aiOptimizingBorderColor,
    aiOptimizingShadow,
    placeholder,
    tip,
    icons,
  } = CREATE_STORY_SCRIPT_STEP

  const { aiOptimizeOverlay } = CREATE_STORY_SCRIPT_STEP

  const { contentWidth, fieldRadius, fieldBackground } = CREATE_STORY_PAGE
  const overlaySize = getAiOptimizeOverlaySize()
  const isOptimizing = aiStatus === 'optimizing'

  useEffect(() => {
    return () => {
      if (optimizeTimerRef.current) {
        clearTimeout(optimizeTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isOptimizing) {
      setCanvasReady(false)
      return
    }

    setCanvasReady(false)
    const timer = setTimeout(() => setCanvasReady(true), 48)

    return () => clearTimeout(timer)
  }, [isOptimizing, optimizeSession])

  const handleQuickPaste = () => {
    if (isOptimizing) {
      return
    }
    void Taro.getClipboardData({
      success: (result) => {
        const pasted = result.data?.trim()
        if (!pasted) {
          void Taro.showToast({ title: '剪贴板为空', icon: 'none' })
          return
        }
        setAiStatus('idle')
        onScriptChange(pasted.slice(0, maxLength))
      },
      fail: () => {
        void Taro.showToast({ title: '粘贴失败', icon: 'none' })
      },
    })
  }

  const handleClear = () => {
    if (isOptimizing) {
      return
    }
    if (!scriptContent.trim()) {
      return
    }
    setClearConfirmVisible(true)
  }

  const handleConfirmClear = () => {
    setAiStatus('idle')
    setContentBeforeOptimize('')
    onScriptChange('')
    setClearConfirmVisible(false)
  }

  const handleAiOptimize = () => {
    if (isOptimizing) {
      return
    }
    if (!scriptContent.trim()) {
      void Taro.showToast({ title: '请先输入剧本内容', icon: 'none' })
      return
    }

    setContentBeforeOptimize(scriptContent)
    if (optimizeTimerRef.current) {
      clearTimeout(optimizeTimerRef.current)
    }
    setOptimizeSession((session) => session + 1)
    setAiStatus('optimizing')

    optimizeTimerRef.current = setTimeout(() => {
      onScriptChange(simulateAiScriptOptimize(scriptContent))
      setAiStatus('optimized')
      optimizeTimerRef.current = null
    }, aiOptimizeDuration)
  }

  const handleUndoClick = () => {
    setUndoConfirmVisible(true)
  }

  const handleConfirmUndo = () => {
    onScriptChange(contentBeforeOptimize)
    setAiStatus('idle')
    setContentBeforeOptimize('')
    setUndoConfirmVisible(false)
  }

  const handleScriptInput = (value: string) => {
    if (isOptimizing) {
      return
    }
    if (aiStatus === 'optimized') {
      setAiStatus('idle')
      setContentBeforeOptimize('')
    }
    onScriptChange(value)
  }

  const renderAiOptimizeButton = () => {
    if (isOptimizing) {
      return (
        <View
          className='box-border inline-flex shrink-0 flex-row items-center'
          style={{
            gap: '4px',
            padding: '6px 12px',
            borderRadius: '27.98px',
            border: `2px solid ${aiOptimizingBorderColor}`,
            boxShadow: aiOptimizingShadow,
          }}
        >
          <Image
            className='block'
            style={{ width: '16px', height: '16px' }}
            src={icons.aiOptimizing}
            mode='aspectFit'
          />
          <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>AI优化中</Text>
        </View>
      )
    }

    return (
      <View className='box-border flex shrink-0 flex-row items-center'>
        <Image
          className='block shrink-0'
          style={{ width: `${aiOptimizeWidth}px`, height: `${aiOptimizeHeight}px` }}
          src={icons.aiOptimize}
          mode='aspectFit'
          onClick={handleAiOptimize}
        />
        {aiStatus === 'optimized' ? (
          <Image
            className='block shrink-0'
            style={{
              width: `${undoButtonSize}px`,
              height: `${undoButtonSize}px`,
              marginLeft: `${undoButtonGap}px`,
            }}
            src={icons.aiOptimizeUndo}
            mode='aspectFit'
            onClick={handleUndoClick}
          />
        ) : null}
      </View>
    )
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
            <Text className='text-[11px] font-normal leading-normal text-[#d0d0d0]'>清空</Text>
          </View>
        </View>
        {renderAiOptimizeButton()}
      </View>

      <View
        className='relative box-border overflow-hidden'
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
          disabled={isOptimizing}
          hidden={isOptimizing}
          onInput={(event) => handleScriptInput(event.detail.value)}
        />
        {!isOptimizing ? (
          <Text className='absolute bottom-[12px] right-[16px] text-[13px] font-normal leading-[20.8px] text-[#a5a5a5]'>
            {scriptContent.length}/{maxLength} 字
          </Text>
        ) : null}

        {isOptimizing ? (
          <View
            className='absolute inset-0 z-10 box-border flex items-center justify-center overflow-hidden'
            style={{
              backgroundColor: aiOptimizeOverlay.maskColor,
              borderRadius: `${fieldRadius}px`,
            }}
          >
            {canvasReady ? (
              <AiOptimizeOverlay
                sessionKey={optimizeSession}
                size={overlaySize}
                duration={aiOptimizeDuration}
              />
            ) : null}
          </View>
        ) : null}
      </View>

      <View className='box-border w-full' style={{ marginTop: `${tipGap}px` }}>
        <Text className='text-[13px] font-normal leading-normal' style={{ color: tip.prefixColor }}>
          {tip.prefix}
          <Text style={{ color: tip.contentColor }}>{tip.content}</Text>
        </Text>
      </View>

      <ScriptAiUndoConfirmPopup
        visible={undoConfirmVisible}
        onClose={() => setUndoConfirmVisible(false)}
        onConfirm={handleConfirmUndo}
      />
      <ScriptAiUndoConfirmPopup
        visible={clearConfirmVisible}
        message='确认清空剧本内容？'
        confirmLabel='确认清空'
        onClose={() => setClearConfirmVisible(false)}
        onConfirm={handleConfirmClear}
      />
    </View>
  )
}
