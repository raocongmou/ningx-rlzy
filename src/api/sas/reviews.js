import request from '@/utils/request'

/* #=====复核人设置api===== */

const baseUrl = '/sas/sasReviewrSetting'

/**
 * #=复核人设置查询
 * @param params
 */
export function sasReviewrSettingSearch (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=复核人设置新增
 * @param data
 */
export function sasReviewrSettingAdd (data) {
  return request({
    url: `${baseUrl}/insert`,
    method: 'POST',
    data
  })
}

/**
 * #=复核人设置删除
 * @param data
 */
export function sasReviewrSettingDelete (data) {
  return request({
    url: `${baseUrl}/delete`,
    method: 'DELETE',
    data
  })
}

/**
 * #=复核人下拉查询
 * @param params
 */
export function getPushDownReviewr (params) {
  return request({
    url: `${baseUrl}/getPushDownReviewr`,
    method: 'get',
    params
  })
}

/**
 * #=检查复核人权限 1- 有权限 2-没有权限
 * @param params
 */
export function checkAuthority (params) {
  return request({
    url: `${baseUrl}/checkAuthority`,
    method: 'get',
    params
  })
}
