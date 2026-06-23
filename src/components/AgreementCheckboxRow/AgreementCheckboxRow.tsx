import { Image, Text, View } from '@tarojs/components'

import type { AgreementItem } from '@/constants/agreementConfirmPopup'

type AgreementCheckboxRowProps = {
  agreed: boolean
  checkboxUnchecked: string
  checkboxChecked: string
  checkboxSize: number
  agreementLineHeight: number
  agreements: AgreementItem[]
  onToggle: () => void
  onAgreementClick: (index: number) => void
  centered?: boolean
}

export function AgreementCheckboxRow({
  agreed,
  checkboxUnchecked,
  checkboxChecked,
  checkboxSize,
  agreementLineHeight,
  agreements,
  onToggle,
  onAgreementClick,
  centered = true,
}: AgreementCheckboxRowProps) {
  return (
    <View
      className={`box-border flex w-full flex-row items-start ${centered ? 'justify-center' : ''}`}
    >
      <View
        className='box-border flex shrink-0 items-center justify-center'
        style={{
          width: `${checkboxSize}px`,
          height: `${agreementLineHeight}px`,
        }}
        onClick={onToggle}
      >
        <Image
          className='block'
          style={{ width: `${checkboxSize}px`, height: `${checkboxSize}px` }}
          src={agreed ? checkboxChecked : checkboxUnchecked}
          mode='aspectFit'
        />
      </View>
      <Text className='ml-[8px] text-[13px] font-normal leading-[18.82px]'>
        <Text className='text-[#a6a7af]'>我已阅读并同意</Text>
        {agreements.map((agreement, index) => (
          <Text
            key={agreement.label}
            className='text-[#6366f1]'
            onClick={() => onAgreementClick(index)}
          >
            {agreement.label}
          </Text>
        ))}
      </Text>
    </View>
  )
}
