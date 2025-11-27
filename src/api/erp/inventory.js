import request from '@/utils/request'

/* #=====库存管理api=====# */

const baseUrl = '/erp/erpInventoryHead'

/**
 * #=分页查询
 * @param {object} data
 */
export function getInventoryList (data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data
  })
}

/**
 * #=新增
 * @param {object} data
 */
export function addInventoryItem (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=修改
 * @param {object} data
 */
export function updateInventoryItem (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=删除
 * @param {string} id
 */
export function deleteInventoryItem (id) {
  return request({
    url: `${baseUrl}/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=查阅
 * @param {string} id
 */
export function getInventoryInfo (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/* #=====企业原始成品api=====# */

const preExgbaseUrl = '/erp/erpInventoryPreExg'

/**
 * #=企业原始成品--分页查询
 * @param {object} data
 */
export function getPreExgList (data) {
  return request({
    url: `${preExgbaseUrl}/list`,
    method: 'post',
    data
  })
}

/**
 * #=企业原始成品--新增
 * @param {object} data
 */
export function addPreExgItem (data) {
  return request({
    url: `${preExgbaseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=企业原始成品--修改
 * @param {object} data
 */
export function updatePreExgItem (data) {
  return request({
    url: `${preExgbaseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=企业原始成品--删除
 * @param {string} id
 */
export function deletePreExgItem (idList) {
  return request({
    url: `${preExgbaseUrl}/list/deleteByList?idList=${idList}`,
    method: 'delete'
  })
}

/**
 * #=企业原始成品--查阅
 * @param {string} id
 */
export function getPreExgInfo (id) {
  return request({
    url: `${preExgbaseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=企业原始成品--成品折料
 * @param {Object} data
 */
export function finfold (data) {
  return request({
    url: `${preExgbaseUrl}/list/finfold`,
    method: 'put',
    data
  })
}

/**
 * #=企业原始成品--导出Excel
 * @param {Object} data
 */
export function exportPreExg (data) {
  return request({
    url: `${preExgbaseUrl}/list/exportExcel`,
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=企业原始成品--导入
 */
export function importPreExg (data) {
  return `${process.env.VUE_APP_BASE_API}${preExgbaseUrl}/list/importExcel`
}

/* #=====企业原始料件api=====# */

const preImgbaseUrl = '/erp/erpInventoryPreImg'

/**
 * #=企业原始料件--分页查询
 * @param {object} data
 */
export function getPreImgList (data) {
  return request({
    url: `${preImgbaseUrl}/list`,
    method: 'post',
    data
  })
}

/**
 * #=企业原始料件--新增
 * @param {object} data
 */
export function addPreImgItem (data) {
  return request({
    url: `${preImgbaseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=企业原始料件--修改
 * @param {object} data
 */
export function updatePreImgItem (data) {
  return request({
    url: `${preImgbaseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=企业原始料件--删除
 * @param {string} id
 */
export function deletePreImgItem (idList) {
  return request({
    url: `${preImgbaseUrl}/list/deleteByList?idList=${idList}`,
    method: 'delete'
  })
}

/**
 * #=企业原始料件--查阅
 * @param {string} id
 */
export function getPreImgInfo (id) {
  return request({
    url: `${preImgbaseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=企业原始料件--成品折料
 * @param {Object} data
 */
export function imgFinfold (data) {
  return request({
    url: `${preImgbaseUrl}/list/finfold`,
    method: 'put',
    data
  })
}

/**
 * #=企业原始料件--导出Excel
 * @param {Object} data
 */
export function exportPreImg (data) {
  return request({
    url: `${preImgbaseUrl}/list/exportExcel`,
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=企业原始料件--导入
 */
export function importPreImg (data) {
  return `${process.env.VUE_APP_BASE_API}${preImgbaseUrl}/list/importExcel`
}

/* #=====企业备案料件api=====# */

const cusImgbaseUrl = '/erp/erpInventoryImg'

/**
 * #=企业备案料件--分页查询
 * @param {object} data
 */
export function getCusImgList (data) {
  return request({
    url: `${cusImgbaseUrl}/list`,
    method: 'post',
    data
  })
}

/**
 * #=企业备案料件--新增
 * @param {object} data
 */
export function addCusImgItem (data) {
  return request({
    url: `${cusImgbaseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=企业备案料件--修改
 * @param {object} data
 */
export function updateCusImgItem (data) {
  return request({
    url: `${cusImgbaseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=企业备案料件--删除
 * @param {string} id
 */
export function deleteCusImgItem (idList) {
  return request({
    url: `${cusImgbaseUrl}/list/deleteByList?idList=${idList}`,
    method: 'delete'
  })
}

/**
 * #=企业备案料件--查阅
 * @param {string} id
 */
export function getCusImgInfo (id) {
  return request({
    url: `${cusImgbaseUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=企业备案料件--导出Excel
 * @param {Object} data
 */
export function exportCusImg (data) {
  return request({
    url: `${cusImgbaseUrl}/list/exportExcel`,
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=企业备案料件--导入
 */
export function importCusImg (data) {
  return `${process.env.VUE_APP_BASE_API}${cusImgbaseUrl}/list/importExcel`
}
