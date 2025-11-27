import request from '@/utils/request'

import { JsonSerialize } from '@/utils/commonFn'

/**
 * #=根据条件查询要素历史
 * @param params
 */
export function selectErpDeclare (params) {
  return request({
    url: '/erp/erpDeclareElements/listByObj',
    method: 'get',
    params,
  })
}

/**
 * #=根据条件查询要素历史明细
 * @param params
 */
export function selectErpDeclareDetail (params) {
  return request({
    url: '/erp/erpDeclareElements/list',
    method: 'get',
    params,
  })
}

/**
 * #=根据当个对象查询要素历史明细
 * @param {object} params - 要素历史明细记录
 */
export function selectErpDeclareByObj (params) {
  return request({
    url: '/erp/erpDeclareElements/listByone',
    method: 'get',
    params,
  })
}

/**
 * #=批量删除
 * @param {[object]} data - 要素历史明细列表
 */
export function deleteDeclareElement (data) {
  return request({
    url: '/erp/erpDeclareElements/delete',
    method: 'delete',
    data,
  })
}

/**
 * #=修改
 * @param {[object]} data - 要素历史明细列表
 * @param {string} isUsefule - 是否有效
 */
export function updateDeclareElementInfo (data, isUsefule) {
  return request({
    url: '/erp/erpDeclareElements/update',
    method: 'post',
    data,
    params: {
      isUsefule,
    },
  })
}

/**
 * #=修改品牌
 * @param data - 选择记录
 *
 */
export function updateBandNameByOid (data) {
  return request({
    url: '/erp/erpDeclareElements/updateBandNameByOid',
    method: 'post',
    data,
  })
}

/**
 * #=查询发送邮件信息
 */
export function selectMail () {
  return request({
    url: '/erp/erpDeclareElements/mailInfo',
    method: 'get',
  }).then(res => {
    return { data: (res.data || [])[0] || {} }
  })
}

/**
 * #=查看异常要素
 * @param params
 */
export function selExceptionInfo (params) {
  return request({
    url: '/erp/erpDeclareElements/selExecptionInfo',
    method: 'get',
    params,
  })
}

/**
 * #=确定发送邮件
 * @param data
 * @param queryData
 */
export function sendEmail (data, queryData) {
  return request({
    url: '/erp/erpDeclareElements/sendEmail',
    method: 'post',
    data: [data, queryData],
  })
}

/**
 * #=导入
 * @param data
 */
export function uploadExcel (data) {
  return request({
    url: '/erp/erpDeclareElements/import',
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data,
  })
}

/**
 * #=导入URL
 */
export function getImportUrl (data) {
  return process.env.VUE_APP_BASE_API + '/erp/erpDeclareElements/import'
}

/**
 * #=导出
 * @param data
 */
export function exportCollectCount (data) {
  return request({
    url: '/erp/erpDeclareElements/export',
    method: 'post',
    responseType: 'blob',
    data,
  })
}

/**
 * #=异常要素导出
 * @param data
 */
export function exportExceptionExcel (data) {
  return request({
    url: '/erp/erpDeclareElements/exportExceptionExcel',
    method: 'post',
    responseType: 'blob',
    data,
  })
}

/**
 * #=上传 查询信息
 * @param params
 */
export function uploadListimg (params) {
  return request({
    url: '/erp/erpDeclareUpload/list',
    method: 'get',
    params,
  })
}

/**
 * #=删除
 * @param params
 */
export function delErpDeclareUpload (params) {
  return request({
    url: '/erp/erpDeclareUpload/delErpDeclareUpload',
    method: 'delete',
    params,
  })
}

/**
 * #=下载
 * @param params
 */
export function downErpDeclareUpload (params) {
  return request({
    url: '/erp/erpDeclareUpload/downloadImage',
    method: 'post',
    responseType: 'blob',
    params,
  })
}

/**
 * #=查阅
 * @param params
 */
export function selErpDeclareUpload (params) {
  return request({
    url: '/erp/erpDeclareUpload/selectErpDeclareUpload',
    method: 'get',
    params,
  })
}

/**
 * #=预归类查询要素历史明细
 */
export function selectErpDeclareElement (params) {
  return request({
    url: '/erp/erpDeclareElements/selectErpDeclareElement',
    method: 'get',
    params,
  })
}

/**
 * #=查阅
 * @param params
 */
export function getErpDeclareUploadUrl (params) {
  return process.env.VUE_APP_BASE_API + '/erp/erpDeclareUpload/selectErpDeclareUpload?' + JsonSerialize(params)
}

/**
 * 上传#=导入URL
 */
export function getUploadImportUrl (data) {
  return process.env.VUE_APP_BASE_API + '/erp/erpDeclareUpload/filesUpload'
}

export default {
  query: selectErpDeclare,
  delete: deleteDeclareElement,
  update: updateDeclareElementInfo,
  upload: uploadExcel,
  export: exportCollectCount,
  updateBrand: updateBandNameByOid,
}
