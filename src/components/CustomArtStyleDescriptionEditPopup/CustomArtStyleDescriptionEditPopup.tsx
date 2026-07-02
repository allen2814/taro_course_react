import { Image, Text, Textarea, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useRef, useState } from 'react'

import { AiOptimizeOverlay } from '@/components/AiOptimizeOverlay/AiOptimizeOverlay'
import { Banner } from '@/components/Banner/Banner'
import { ScriptAiUndoConfirmPopup } from '@/components/ScriptAiUndoConfirmPopup/ScriptAiUndoConfirmPopup'
import { getAiOptimizeOverlaySize } from '@/constants/aiOptimizeOverlay'
import {
  CUSTOM_ART_STYLE_DESCRIPTION_MAX_LENGTH,
  CUSTOM_ART_STYLE_PAGE,
  simulateAiStyleDescriptionOptimize,
} from '@/constants/customArtStyle'
import { CREATE_STORY_PAGE } from '@/constants/createStory'

type CustomArtStyleDescriptionEditPopupProps = {
  visible: boolean
  value: string
  onClose: () => void
  onConfirm: (value: string) => void
}

type AiOptimizeStatus = 'idle' | 'optimizing' | 'optimized'

export function CustomArtStyleDescriptionEditPopup({
  visible,
  value,
  onClose,
  onConfirm,
}: CustomArtStyleDescriptionEditPopupProps) {
  const [draft, setDraft] = useState(value)
  const [aiStatus, setAiStatus] = useState<AiOptimizeStatus>('idle')
  const [contentBeforeOptimize, setContentBeforeOptimize] = useState('')
  const [undoConfirmVisible, setUndoConfirmVisible] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)
  const [optimizeSession, setOptimizeSession] = useState(0)
  const optimizeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const popup = CUSTOM_ART_STYLE_PAGE.descriptionEditPopup
  const { fieldBackground } = CREATE_STORY_PAGE
  const overlaySize = getAiOptimizeOverlaySize()
  const isOptimizing = aiStatus === 'optimizing'

  useEffect(() => {
    if (visible) {
      setDraft(value)
      setAiStatus('idle')
      setContentBeforeOptimize('')
      setUndoConfirmVisible(false)
    }
  }, [visible, value])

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

  if (!visible) {
    return null
  }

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
        setDraft(pasted.slice(0, CUSTOM_ART_STYLE_DESCRIPTION_MAX_LENGTH))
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
    setAiStatus('idle')
    setContentBeforeOptimize('')
    setDraft('')
  }

  const handleAiOptimize = () => {
    if (isOptimizing) {
      return
    }
    if (!draft.trim()) {
      void Taro.showToast({ title: '请先输入风格描述', icon: 'none' })
      return
    }

    setContentBeforeOptimize(draft)
    if (optimizeTimerRef.current) {
      clearTimeout(optimizeTimerRef.current)
    }
    setOptimizeSession((session) => session + 1)
    setAiStatus('optimizing')

    optimizeTimerRef.current = setTimeout(() => {
      setDraft(simulateAiStyleDescriptionOptimize(draft))
      setAiStatus('optimized')
      optimizeTimerRef.current = null
    }, popup.aiOptimizeDuration)
  }

  const handleUndoClick = () => {
    setUndoConfirmVisible(true)
  }

  const handleConfirmUndo = () => {
    setDraft(contentBeforeOptimize)
    setAiStatus('idle')
    setContentBeforeOptimize('')
    setUndoConfirmVisible(false)
  }

  const handleInput = (nextValue: string) => {
    if (isOptimizing) {
      return
    }
    if (aiStatus === 'optimized') {
      setAiStatus('idle')
      setContentBeforeOptimize('')
    }
    setDraft(nextValue.slice(0, CUSTOM_ART_STYLE_DESCRIPTION_MAX_LENGTH))
  }

  const handleConfirm = () => {
    if (isOptimizing) {
      return
    }
    onConfirm(draft.trim())
    onClose()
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
            border: `2px solid ${popup.aiOptimizingBorderColor}`,
            boxShadow: popup.aiOptimizingShadow,
          }}
        >
          <Image
            className='block'
            style={{ width: '16px', height: '16px' }}
            src={popup.icons.aiOptimizing}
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
          style={{ width: `${popup.aiOptimizeWidth}px`, height: `${popup.aiOptimizeHeight}px` }}
          src={popup.icons.aiOptimize}
          mode='aspectFit'
          onClick={handleAiOptimize}
        />
        {aiStatus === 'optimized' ? (
          <Image
            className='block shrink-0'
            style={{
              width: `${popup.undoButtonSize}px`,
              height: `${popup.undoButtonSize}px`,
              marginLeft: `${popup.undoButtonGap}px`,
            }}
            src={popup.icons.aiOptimizeUndo}
            mode='aspectFit'
            onClick={handleUndoClick}
          />
        ) : null}
      </View>
    )
  }

  const textareaInnerHeight =
    popup.textareaHeight - popup.textareaPaddingY * 2 - 24

  return (
    <View className='fixed inset-0 z-[10000] box-border flex items-center justify-center px-[16px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex w-full flex-col items-center'
        catchMove
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          height: `${popup.height}px`,
          paddingTop: `${popup.paddingTop}px`,
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
          paddingBottom: `${popup.paddingBottom}px`,
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
        }}
      >
        <View className='box-border w-full' style={{ width: `${popup.textareaWidth}px` }}>
          <Banner title={popup.bannerTitle} />

          <View className='box-border flex w-full flex-row items-center justify-between'>
            <View
              className='box-border flex flex-row items-center'
              style={{ gap: `${popup.toolbarButtonGap}px` }}
            >
              <View
                className='box-border flex items-center rounded-[29px] px-[12px] py-[6px]'
                style={{ backgroundColor: fieldBackground }}
                onClick={handleQuickPaste}
              >
                <Text className='text-[11px] font-normal leading-normal text-[#d0d0d0]'>
                  快捷粘贴
                </Text>
              </View>
              <View
                className='box-border flex items-center rounded-[29px] bg-[#2D2D2D] px-[12px] py-[6px]'
                onClick={handleClear}
              >
                <Text className='text-[11px] font-normal leading-normal text-[#8d8c91]'>清空</Text>
              </View>
            </View>
            {renderAiOptimizeButton()}
          </View>

          <View
            className='relative box-border overflow-hidden'
            style={{
              width: `${popup.textareaWidth}px`,
              height: `${popup.textareaHeight}px`,
              marginTop: `${popup.toolbarToTextareaGap}px`,
              borderRadius: `${popup.textareaRadius}px`,
              border: `1px solid ${popup.textareaBorderColor}`,
              backgroundColor: popup.textareaBackground,
              paddingTop: `${popup.textareaPaddingY}px`,
              paddingBottom: `${popup.textareaPaddingY}px`,
              paddingLeft: `${popup.textareaPaddingX}px`,
              paddingRight: `${popup.textareaPaddingX}px`,
              boxSizing: 'border-box',
            }}
          >
            <Textarea
              className='box-border w-full text-[13px] font-normal leading-normal text-[#f7f7f7]'
              style={{ height: `${textareaInnerHeight}px`, width: '279px' }}
              placeholder={popup.textareaPlaceholder}
              placeholderClass='text-[13px] font-normal leading-normal text-[#a5a5a5]'
              value={draft}
              maxlength={CUSTOM_ART_STYLE_DESCRIPTION_MAX_LENGTH}
              disabled={isOptimizing}
              hidden={isOptimizing}
              focus
              onInput={(event) => handleInput(event.detail.value)}
            />
            {!isOptimizing ? (
              <View
                className='absolute bottom-[12px] right-[16px] box-border flex flex-row items-center'
                style={{ gap: `${popup.confirmToCountGap}px` }}
              >
                <Text className='text-[13px] font-normal leading-normal text-[#8e8e93]'>
                  {draft.length}/{CUSTOM_ART_STYLE_DESCRIPTION_MAX_LENGTH}字
                </Text>
                <View
                  className='box-border inline-flex items-center justify-center'
                  style={{
                    padding: '5px 16px',
                    borderRadius: `${popup.confirmButtonRadius}px`,
                    backgroundColor: popup.confirmBackground,
                  }}
                  onClick={handleConfirm}
                >
                  <Text className='text-[13px] font-medium leading-normal text-[#ffffff]'>确认</Text>
                </View>
              </View>
            ) : null}

            {isOptimizing ? (
              <View
                className='absolute inset-0 z-10 box-border flex items-center justify-center overflow-hidden'
                style={{
                  backgroundColor: popup.aiOptimizeOverlay.maskColor,
                  borderRadius: `${popup.textareaRadius}px`,
                }}
              >
                {canvasReady ? (
                  <AiOptimizeOverlay
                    sessionKey={optimizeSession}
                    size={overlaySize}
                    duration={popup.aiOptimizeDuration}
                  />
                ) : null}
              </View>
            ) : null}
          </View>
        </View>
      </View>

      <ScriptAiUndoConfirmPopup
        visible={undoConfirmVisible}
        onClose={() => setUndoConfirmVisible(false)}
        onConfirm={handleConfirmUndo}
      />
    </View>
  )
}
