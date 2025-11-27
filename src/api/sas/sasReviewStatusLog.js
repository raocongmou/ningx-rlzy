import request from '@/utils/request'

export function getReviewProcessLog (billOid) {
  return request({
    url: `/sas/sasReviewrStatusLog/getListByBillNo?billOid=${billOid}`,
    method: 'get',
  })
}
