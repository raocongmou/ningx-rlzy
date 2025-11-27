import request from '@/utils/request'

/**
 * #= 技术人员列表
 */
export function getPushDownReviewr () {
  return request({
    url: `/sas/sasReviewrSetting/getPushDownReviewr`,
    method: 'get',
  })
}
