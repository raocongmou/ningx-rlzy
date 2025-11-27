import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

const BASE_API = process.env.VUE_APP_BASE_API

/* #=====企业原始设备=====# */

/**
 * #=分页查询erpPreEquipment 列表
 * @param params
 */
export function getErpPreEquipment (params) {
  return request({
    url: '/erp/erpPreEquipment/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id删除erpPreEquipment
 * @param id
 */
export function deleteErpEquipment (id) {
  return request({
    url: `/erp/erpPreEquipment/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询erpPreEquipment
 * @param id
 */
export function viewErpPreEquipment (id) {
  return request({
    url: `/erp/erpPreEquipment/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增eerpPreEquipment
 * @param data
 */
export function addErpPreEquipment (data) {
  return request({
    url: `/erp/erpPreEquipment/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpPreEquipmentByList (params) {
  return request({
    url: `/erp/erpPreEquipment/list/deleteByList?idList=${params}`,
    method: 'delete'
  })
}

/**
 * #=导入erpPreEquipment
 * @param importType
 */
export function importErpPreEquipment (data) {
  return request({
    url: `/erp/erpPreEquipment/list/import`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data
  })
}

/**
 * #=修改erpPreEquipment
 * @param data
 */
export function updateErpPreEquipment (data) {
  return request({
    url: `/erp/erpPreEquipment/list/update`,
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
    url: `${BASE_API}/erp/erpPreEquipment/list/ExportExcel`,
    params
  })
}

/**
 * 获取企业设备最大序号
 * @param data
 */
export function getMaxGdsSeqno (data) {
  return request({
    url: `/erp/erpPreEquipment/list/getMaxGdsSeqno`,
    method: 'post',
    data
  })
}
