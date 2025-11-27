import request from '@/utils/request'

/* #=====单证复核流程设置api===== */

const baseUrl = '/sas/sasReviewSettingNode'

/**
 * #=查询列表sasReviewSettingNode
 * @param params
 */
export function getReviewSettingNode (params) {
  return request({
    url: `${baseUrl}/selectList`,
    method: 'get',
    params
  })
}

/**
 * #=新增
 * @param data
 */
export function addReviewSettingNode (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param idList
 */
export function delReviewSettingNodeByList (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList`,
    method: 'delete',
    data: {
      idList
    }
  })
}

/**
 * #=修改
 * @param data
 */
export function updateReviewSettingNode (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=根据id删除
 * @param id
 */
export function deleteReviewSettingNode (id) {
  return request({
    url: `${baseUrl}/list/${id}/delete`,
    method: 'delete',
  })
}
