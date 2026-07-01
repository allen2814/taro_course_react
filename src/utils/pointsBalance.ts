import { POINTS_RECHARGE_PAGE } from '@/constants/pointsRecharge'

export function getUserPointsBalance() {
  return POINTS_RECHARGE_PAGE.balance.total
}
