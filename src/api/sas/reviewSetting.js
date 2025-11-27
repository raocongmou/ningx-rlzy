import request from '@/utils/request'

/* #=====单证类型复核设定api===== */

const baseUrl = '/sas/sasReviewSettingType'

/**
 * #=分页查询sasReviewSettingType
 * @param params
 */
export function getReviewrSettingTypeList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=新增sasReviewSettingType
 * @param data
 */
export function addReviewrSettingType (data) {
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
export function deleteReviewrSettingTypeList (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList?idList=${idList}`,
    method: 'delete',
  })
}

/**
 * #=修改sasReviewSettingType
 * @param data
 */
export function updateReviewrSettingType (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=根据id查询sasReviewSettingType
 * @param id
 */
export function getReviewrSettingTypeInfo (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=获取企业下启用的复核类型
 * @param params
 */
export function getSelectReviewrTypeList (params) {
  return request({
    url: `${baseUrl}/list/selectReviewrTypeList`,
    method: 'get',
    params
  })
}
