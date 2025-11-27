import request from '@/utils/request'

/* #=====内部通知单默认设置表 api===== */

const baseUrl = '/sas/sasDocPackageListSet'

/**
 * #=查询内部通知单默认设置数据
 * @params {object}
 */
export function getDocPackageListSet (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=新增内部通知单默认设置表
 * @data {object}
 */
export function addDocPackageListSet (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=恢复默认设置数据
 * @data {object}
 */
export function recoveryDefaultData (params) {
  return request({
    url: `${baseUrl}/list/recoveryDefaultData`,
    method: 'delete',
    params
  })
}

/**
 * #=修改内部通知单默认设置表
 * @data {object}
 */
export function updateDocPackageListSet (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'post',
    data
  })
}
