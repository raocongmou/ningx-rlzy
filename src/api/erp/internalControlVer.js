import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====企业订单内控管理=====# */

const baseUrl = '/erp/erpInternalControlVer'

/**
 * #=列表
 * @param params
 */
export function getErpInternalControlVerList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=新增
 * @param data
 */
export function addErpInternalControlVer (data) {
  return request({
    url: `${baseUrl}/add`,
    method: 'post',
    data
  })
}

/**
 * #=删除
 * @param idList
 */
export function deleteErpInternalControlVer (idList) {
  return request({
    url: `${baseUrl}/delete`,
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
export function updateErpInternalControlVer (data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    data
  })
}

/**
 * #=选择下拉框料号
 * @param params
 */
export function getSelectGdsMtNoData (params) {
  return request({
    url: `${baseUrl}/selectGdsMtNo`,
    method: 'get',
    params
  })
}

/**
 * #=选择下拉框版本号
 * @param params
 */
export function getSelectUcnsVerno (params) {
  return request({
    url: `${baseUrl}/selectUcnsVerno`,
    method: 'get',
    params
  })
}

/**
 * #=输出
 * @param params
 */
export function exportExcel (params) {
  const url = process.env.VUE_APP_BASE_API + `${baseUrl}/exportExcel`
  let options = {
    url,
    params
  }
  downloadFile(options)
}

/**
 * #=选择下拉框工单编号
 * @docTypecd {string}
 */
export function getSelectWorkOrderNoList (docTypecd, gdsMtno) {
  return request({
    url: `${baseUrl}/selectWorkOrderNoList`,
    method: 'get',
    params: {
      docTypecd,
      endprdGdsMtno: gdsMtno
    }
  })
}

/**
 * #=查询内控版本号
 * @params {object}
 */
export function getErpInternalControlVer (params) {
  return request({
    url: `${baseUrl}/selectErpInternalControlVer`,
    method: 'get',
    params
  })
}
