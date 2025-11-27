import request from '@/utils/request'

/* #=====单证复核流程设定api===== */

const baseUrl = '/cop/ssolink'

/**
 * #=新增sasReviewFlow
 * @param data
 */
export function addReviewFlow (data) {
  return request({
    url: `${baseUrl}/ssoPwConfigAdd`,
    method: 'post',
    data
  })
}

/**
 * #=修改
 * @param data
 */
export function updateReviewFlow (data) {
  return request({
    url: `${baseUrl}/ssoPwConfigUpdate`,
    method: 'post',
    data
  })
}

/**
 * #=根据id查询
 * @param id
 */
export function getReviewFlowInfo () {
  return request({
    url: `${baseUrl}/ssoPwConfigView`,
    method: 'get',
  })
}
