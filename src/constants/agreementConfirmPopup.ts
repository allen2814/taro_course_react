export const AGREEMENT_CONFIRM_POPUP = {
  width: 311,
  background: '#242424',
  borderRadius: 16,
  paddingTop: 24,
  paddingBottom: 20,
  paddingX: 20,
  titleToDescGap: 12,
  descToLinkGap: 16,
  linkToButtonGap: 24,
  buttonHeight: 40,
  buttonRadius: 20,
  buttonBackground: '#6366F1',
  cancelGap: 16,
} as const

export type AgreementItem = {
  label: string
  url: string
}
