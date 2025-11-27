import request from '@/utils/request'

/* #=====进出口资料自定义导入表操作 api===== */

const baseUrl = '/sas/sasDocImport/list'

/**
 * #=查询进出口资料归并拆分自定义设置数据
 * @params {object}
 */
export function getDocImportList (params) {
  return request({
    url: `${baseUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=设置进出口资料导入格式
 * @params {object}
 */
export function addDocImportList (params) {
  return request({
    url: `${baseUrl}/add`,
    method: 'get',
    params
  })
}

/**
 * #=恢复默认设置数据
 * @data {object}
 */
export function recoverDocImportList (data) {
  return request({
    url: `${baseUrl}/recoveryDefaultData`,
    method: 'delete',
    data
  })
}
