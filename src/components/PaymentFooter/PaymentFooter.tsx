import { Text, View } from '@tarojs/components'
import { useState } from 'react'

import { AgreementCheckboxRow } from '@/components/AgreementCheckboxRow/AgreementCheckboxRow'
import { AgreementConfirmPopup } from '@/components/AgreementConfirmPopup/AgreementConfirmPopup'
import type { AgreementItem } from '@/constants/agreementConfirmPopup'

type PaymentFooterProps = {
  buttonLabel: string
  agreed: boolean
  checkboxUnchecked: string
  checkboxChecked: string
  checkboxSize: number
  agreementLineHeight: number
  agreements: AgreementItem[]
  footerBottom: number
  buyToAgreementGap: number
  buyButtonWidth: number
  buyButtonHeight: number
  buyButtonRadius: number
  buyBackground: string
  paddingX: number
  onAgreeChange: (agreed: boolean) => void
  onPay: () => void
}

export function PaymentFooter({
  buttonLabel,
  agreed,
  checkboxUnchecked,
  checkboxChecked,
  checkboxSize,
  agreementLineHeight,
  agreements,
  footerBottom,
  buyToAgreementGap,
  buyButtonWidth,
  buyButtonHeight,
  buyButtonRadius,
  buyBackground,
  paddingX,
  onAgreeChange,
  onPay,
}: PaymentFooterProps) {
  const [popupVisible, setPopupVisible] = useState(false)
  const [activeAgreementIndex, setActiveAgreementIndex] = useState(0)
  const [payAfterAgree, setPayAfterAgree] = useState(false)

  const activeAgreement = agreements[activeAgreementIndex] ?? agreements[0]

  const openAgreementPopup = (index: number, triggerPayAfter = false) => {
    setActiveAgreementIndex(index)
    setPayAfterAgree(triggerPayAfter)
    setPopupVisible(true)
  }

  const handlePay = () => {
    if (!agreed) {
      openAgreementPopup(0, true)
      return
    }
    onPay()
  }

  const handleConfirm = () => {
    onAgreeChange(true)
    setPopupVisible(false)
    if (payAfterAgree) {
      setPayAfterAgree(false)
      onPay()
    }
  }

  const handleClosePopup = () => {
    setPayAfterAgree(false)
    setPopupVisible(false)
  }

  return (
    <>
      <View
        className='box-border flex w-full flex-col items-center'
        style={{
          paddingLeft: `${paddingX}px`,
          paddingRight: `${paddingX}px`,
          paddingBottom: `${footerBottom}px`,
        }}
      >
        <View
          className='box-border flex items-center justify-center'
          style={{
            width: `${buyButtonWidth}px`,
            height: `${buyButtonHeight}px`,
            borderRadius: `${buyButtonRadius}px`,
            backgroundColor: buyBackground,
          }}
          onClick={handlePay}
        >
          <Text className='text-[14px] font-medium leading-normal text-[#ffffff]'>{buttonLabel}</Text>
        </View>

        <View style={{ marginTop: `${buyToAgreementGap}px`, width: '100%' }}>
          <AgreementCheckboxRow
            agreed={agreed}
            checkboxUnchecked={checkboxUnchecked}
            checkboxChecked={checkboxChecked}
            checkboxSize={checkboxSize}
            agreementLineHeight={agreementLineHeight}
            agreements={agreements}
            onToggle={() => onAgreeChange(!agreed)}
            onAgreementClick={(index) => openAgreementPopup(index, false)}
          />
        </View>
      </View>

      <AgreementConfirmPopup
        visible={popupVisible}
        title={activeAgreement.label}
        agreementUrl={activeAgreement.url}
        onClose={handleClosePopup}
        onConfirm={handleConfirm}
      />
    </>
  )
}
