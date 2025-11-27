import request from '@/utils/request'

/* #=====进出口资料模板设置api===== */

/**
 * #=分页查询进出口资料模板表
 * @param params
 */
export function getDocHeadSetList (params) {
  return request({
    url: '/sas/sasDocHeadSet/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id删除进出口资料模板表
 * @param id
 */
export function deleteDocHeadSetList (id) {
  return request({
    url: `/sas/sasDocHeadSet/list/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=根据id查询进出口资料模板表
 * @param id
 */
export function getDocHeadSetInfo (id) {
  return request({
    url: `/sas/sasDocHeadSet/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=新增进出口资料模板表
 * @param data
 */
export function addDocHeadSetList (data) {
  return request({
    url: `/sas/sasDocHeadSet/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除进出口资料模板表
 * @param params
 */
export function deleteDocHeadSetByList (params) {
  return request({
    url: `/sas/sasDocHeadSet/list/deleteByList?idList=${params}`,
    method: 'delete'
  })
}

/**
 * #=修改进出口资料模板表
 * @param data
 */
export function updateDocHeadSetList (data) {
  return request({
    url: `/sas/sasDocHeadSet/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=分页查询进出口资料模板数据-有是否默认排序
 * @param params
 */
export function getSasDocConfigList (params) {
  return request({
    url: `/sas/sasDocConfig/list`,
    method: 'get',
    params
  })
}

/**
 * #=新增进出口资料模板配置表
 * @param data
 */
export function addSasDocConfigList (data) {
  return request({
    url: `/sas/sasDocConfig/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=修改进出口资料模板配置表
 * @param data
 */
export function updateSasDocConfigList (data) {
  return request({
    url: `/sas/sasDocConfig/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=查询进出口资料模版配置数据
 * @param params
 */
export function selectSasDocConfig (params) {
  return request({
    url: `/sas/sasDocConfig/selectSasDocConfig`,
    method: 'get',
    params
  })
}

/**
 * #=新增进出口资料模板表
 * @param params
 */
export function insertDocSet (params) {
  return request({
    url: `/sas/sasDocHeadSet/insertDocSet`,
    method: 'get',
    params
  })
}
