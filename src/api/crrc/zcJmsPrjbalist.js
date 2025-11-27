import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

const baseURL = process.env.VUE_APP_BASE_API

/**
 * #=分页查询减免税项目申请货物子表
 * @param data
 */
export function selectZcJmsPrjbalistList (data) {
  return request({
    url: '/zc/zcJmsPrjbalist/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询减免税项目申请货物子表
 * @param id
 */
export function selectZcJmsPrjbalistById (id) {
  return request({
    url: `/zc/zcJmsPrjbalist/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=批量删除减免税项目申请货物子表
 * @param idList
 */
export function deleteZcJmsPrjbalistByList (idList) {
  return request({
    url: '/zc/zcJmsPrjbalist/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=新增减免税项目申请货物子表
 * @param data
 */
export function addZcJmsPrjbalist (data) {
  return request({
    url: '/zc/zcJmsPrjbalist/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改减免税项目申请货物子表
 * @param data
 */
export function updateZcJmsPrjbalist (data) {
  return request({
    url: '/zc/zcJmsPrjbalist/list/update',
    method: 'put',
    data
  })
}

/**
 * #=减免税货物管理预警提示-减免税货物的监管期限
 * @param data
 */
export function selectZcJmsPrjbalistWarning (data) {
  return request({
    url: '/zc/zcJmsPrjbalist/WarningList',
    method: 'post'
  })
}

/**
 * #=减免税货物管理预警提示-不再提醒
 * @param oid
 */
export function zcJmsPrjbalistCloseWarning (oid) {
  return request({
    url: '/zc/zcJmsPrjbalist/list/update',
    method: 'put',
    data: {
      oid,
      warnFlag: '2'
    }
  })
}

/**
 * #=进口订单选择-分页查询
 * @param data
 */
export function selectZcPurchaseorderList (data) {
  return request({
    url: '/zc/zcJmsPrjbalist/list/selectZcPurchaseorderList',
    method: 'post',
    data
  })
}

/**
 * #=进口订单确定
 * @param dataNo
 * @param seqNo
 */
export function addZcPurchaseorderToList (dataNo, seqNo) {
  return request({
    url: '/zc/zcJmsPrjbalist/list/addZcPurchaseorderToList',
    method: 'post',
    params: {
      dataNo,
      seqNo
    }
  })
}

/**
 * #=减免税异地查询项目申请货物子表
 */
export function selectZcJmsPrjbalistListByDataNo (data) {
  return request({
    url: '/zc/zcJmsPrjbalist/list/selectZcJmsPrjbalistListByDataNo',
    method: 'post',
    data: {
      cutId: '',
      ...data
    }
  })
}

/**
 * #=download
 */
export function downloadImportTemplate (fileName, emsType = 'jm') {
  return downloadFile({
    url: `${baseURL}/importTemplate/download`,
    method: 'post',
    target: '_blank',
    params: {
      emsType,
      fileName,
    }
  })
}

/**
 * #=减免税货物信息导入
 */
export function getImportBaListExcelUrl () {
  return `${baseURL}/zc/zcJmsPrjbalist/import`
}

/**
 * #=减免税补全海关信息导入URL
 */
export function getImportCusInfoUrl () {
  return `${baseURL}/zc/zcJmsPrjbalist/importCusInfo`
}
