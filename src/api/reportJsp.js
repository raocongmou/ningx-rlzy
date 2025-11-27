import { JsonSerialize } from '@/utils/commonFn'

export function getReportUrl (rpx, params = {}) {
  const queryStr = JsonSerialize(Object.assign({
    decimal: 2,
    t: Math.random()
  }, params))
  return `${window.location.origin}/iframe/rqReport/reportJsp/showReport.jsp?rpx=${rpx}.rpx&${queryStr}`
}
