import request from '@/utils/request'

/* #=====单证复核流程设定api===== */

const baseUrl = '/sas/sasReviewSetting'

/**
 * #=分页查询sasReviewFlow
 * @param params
 */
export function getReviewFlowList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=新增sasReviewFlow
 * @param data
 */
export function addReviewFlow (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param {string} idList 删除数据的主键逗号分隔（此处默认单选）
 */
export function deleteReviewFlow (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList?idList=${idList}`,
    method: 'delete',
  })
}

/**
 * #=修改
 * @param data
 */
export function updateReviewFlow (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=根据id查询
 * @param id
 */
export function getReviewFlowInfo (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=根据id查询sasReviewSettingType
 * @param params
 */
export function ckReviewrTypeIsExis (params) {
  return request({
    url: `${baseUrl}/list/selectReviewrTypeIsExis`,
    method: 'get',
    params
  })
}
