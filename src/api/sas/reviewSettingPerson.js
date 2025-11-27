import request from '@/utils/request'

/* #=====单证复核人员设置api===== */

const baseUrl = '/sas/sasReviewSettingPerson'

/**
 * #=分页查询sasReviewSettingPerson
 * @param params
 */
export function getReviewSettingPerson (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=查询单证复核流程高阶主管
 * @param params
 */
export function selectMaxReviewrLevel (params) {
  return request({
    url: `${baseUrl}/list/selectMaxReviewrLevel`,
    method: 'get',
    params
  })
}

/**
 * #=根据id删除sasReviewPerson
 * @param id
 */
export function deleteReviewSettingPerson (id) {
  return request({
    url: `${baseUrl}/list/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=根据id查询sasReviewPerson
 * @param id
 */
export function getReviewSettingPersonInfo (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=新增sasReviewPerson
 * @param data
 */
export function addReviewSettingPerson (data) {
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
export function delReviewSettingPersonByList (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList`,
    method: 'delete',
    data: {
      idList
    }
  })
}

/**
 * #=修改sasReviewPerson
 * @param data
 */
export function updateReviewSettingPerson (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}
