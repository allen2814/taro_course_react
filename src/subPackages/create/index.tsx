import { useState } from 'react'
import { ScrollView, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { CreateStoryAssetsStep } from '@/components/CreateStoryAssetsStep/CreateStoryAssetsStep'
import { CreateStoryBasicStep } from '@/components/CreateStoryBasicStep/CreateStoryBasicStep'
import { CreateStoryScriptFooter } from '@/components/CreateStoryScriptFooter/CreateStoryScriptFooter'
import { CreateStoryScriptStep } from '@/components/CreateStoryScriptStep/CreateStoryScriptStep'
import { CreateStoryStepButton } from '@/components/CreateStoryStepButton/CreateStoryStepButton'
import { CreateStoryStepTabs } from '@/components/CreateStoryStepTabs/CreateStoryStepTabs'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { CREATE_STORY_SCRIPT_STEP } from '@/constants/createStoryScript'
import {
  CREATE_STORY_PAGE,
  DEFAULT_ART_STYLE,
  getCreateStoryNextButtonLabel,
  type VideoAspectRatio,
} from '@/constants/createStory'

export default function CreateStoryPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [maxCompletedStep, setMaxCompletedStep] = useState(-1)
  const [filmName, setFilmName] = useState('')
  const [aspectRatio, setAspectRatio] = useState<VideoAspectRatio>('portrait')
  const [artStyleId, setArtStyleId] = useState(DEFAULT_ART_STYLE.id)
  const [artStyleLocked] = useState(false)
  const [scriptContent, setScriptContent] = useState('')

  const { footerButtonHeight, footerButtonBottom } = CREATE_STORY_PAGE
  const { footerBottom, analyzeButtonHeight } = CREATE_STORY_SCRIPT_STEP
  const basicScrollBottomPadding = footerButtonHeight + footerButtonBottom + 16
  const scriptScrollBottomPadding = footerBottom + analyzeButtonHeight + 16
  const scrollBottomPadding = activeStep === 1 ? scriptScrollBottomPadding : basicScrollBottomPadding

  const handleNext = () => {
    if (activeStep === 0 && !filmName.trim()) {
      void Taro.showToast({ title: '请输入短片名称', icon: 'none' })
      return
    }

    setMaxCompletedStep((prev) => Math.max(prev, activeStep))

    if (activeStep < CREATE_STORY_PAGE.steps.length - 1) {
      setActiveStep((prev) => prev + 1)
    }
  }

  const handleScriptPrev = () => {
    setActiveStep(0)
  }

  const handleScriptAnalyze = () => {
    if (!scriptContent.trim()) {
      return
    }
    setMaxCompletedStep((prev) => Math.max(prev, 1))
    if (activeStep < CREATE_STORY_PAGE.steps.length - 1) {
      setActiveStep(2)
    }
  }

  return (
    <SecondaryPageLayout
      title='短片制作'
      backgroundColor={CREATE_STORY_PAGE.background}
      headerToContentGap={CREATE_STORY_PAGE.headerToTabsGap}
    >
      <View className='box-border w-full'>
        <CreateStoryStepTabs
          activeStep={activeStep}
          maxCompletedStep={maxCompletedStep}
          onChange={setActiveStep}
        />

        <ScrollView
          scrollY
          enhanced
          showScrollbar={false}
          className='box-border w-full'
          style={{ maxHeight: 'calc(100vh - 180px)', paddingBottom: `${scrollBottomPadding}px` }}
        >
          {activeStep === 0 ? (
            <CreateStoryBasicStep
              filmName={filmName}
              aspectRatio={aspectRatio}
              artStyleId={artStyleId}
              artStyleLocked={artStyleLocked}
              onFilmNameChange={setFilmName}
              onAspectRatioChange={setAspectRatio}
              onArtStyleChange={(style) => setArtStyleId(style.id)}
            />
          ) : null}
          {activeStep === 1 ? (
            <CreateStoryScriptStep
              scriptContent={scriptContent}
              onScriptChange={setScriptContent}
            />
          ) : null}
          {activeStep === 2 ? <CreateStoryAssetsStep /> : null}
        </ScrollView>

        {activeStep === 0 ? (
          <CreateStoryStepButton
            label={getCreateStoryNextButtonLabel(activeStep)}
            onClick={handleNext}
          />
        ) : null}
        {activeStep === 1 ? (
          <CreateStoryScriptFooter
            hasContent={scriptContent.trim().length > 0}
            onPrev={handleScriptPrev}
            onAnalyze={handleScriptAnalyze}
          />
        ) : null}
      </View>
    </SecondaryPageLayout>
  )
}
