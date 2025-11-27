import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

const BASE_API = process.env.VUE_APP_BASE_API

/* #=====企业原始设备=====# */

/**
 * #=分页查询erpPreSemiProduce 列表
 * @param params
 */
export function getErpPreSemiProduce (params) {
  return request({
    url: '/erp/erpPreSemiProduce/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id删除erpPreSemiProduce
 * @param id
 */
export function deleteErpSemiProduce (id) {
  return request({
    url: `/erp/erpPreSemiProduce/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询erpPreSemiProduce
 * @param id
 */
export function viewErpPreSemiProduce (id) {
  return request({
    url: `/erp/erpPreSemiProduce/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增eerpPreSemiProduce
 * @param data
 */
export function addErpPreSemiProduce (data) {
  return request({
    url: `/erp/erpPreSemiProduce/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpPreSemiProduceByList (params) {
  return request({
    url: `/erp/erpPreSemiProduce/list/deleteByList?idList=${params}`,
    method: 'delete'
  })
}

/**
 * #=导入erpPreSemiProduce
 * @param importType
 */
export function importErpPreSemiProduce (data) {
  return request({
    url: `/erp/erpPreSemiProduce/list/import`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data
  })
}

/**
 * #=修改erpPreSemiProduce
 * @param data
 */
export function updateErpPreSemiProduce (data) {
  return request({
    url: `/erp/erpPreSemiProduce/list/update`,
    method: 'put',
    data
  })
}

/**
 * 企业原始设备导出
 * @param {Object} params
 */
export function exportChangeExcel (params) {
  downloadFile({
    url: `${BASE_API}/erp/erpPreSemiProduce/list/ExportExcel`,
    params
  })
}

/**
 * 获取企业设备最大序号
 * @param data
 */
export function getMaxGdsSeqno (data) {
  return request({
    url: `/erp/erpPreSemiProduce/list/getMaxGdsSeqno`,
    method: 'post',
    data
  })
}
