import request from '@/utils/request'

/* #=====进出口资料归并拆分自定义设置 api===== */

const baseUrl = '/sas/sasDocMergeSplit'

/**
 * #=查询进出口资料归并拆分自定义设置数据
 * @params {object}
 */
export function getDocMergeSplitList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=新增进出口资料归并拆分自定义设置
 * @data {object}
 */
export function addDocMergeSplitList (data) {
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
export function updateDocMergeSplitList (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}
