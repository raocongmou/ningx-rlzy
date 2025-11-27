import request from '@/utils/request'

export function addInvHead (params) {
  return request({
    url: '/sas/sasAbStartDemoInvoice/list/addInv',
    method: 'post',
    params
  })
}
