import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

const baseURL = process.env.VUE_APP_BASE_API

/* #=====报关数据报关表头api===== */

/**
 * #=查询是否在报关录入数据，若存在，则返回提示，若不存在，则执行录入报关单
 * @param params
 */
export function checkDecDeclare (params) {
  return request({
    url: '/sas/sasDocDecHead/checkDecDeclare',
    method: 'get',
    params
  })
}

/**
 * #=查询是否在账册清单或手册清单录入数据，若存在，则返回提示，若不存在，则执行录入清单
 * @param data
 */
export function checkInvDeclare (params) {
  return request({
    url: `/sas/sasDocDecHead/checkInvDeclare`,
    method: 'get',
    params
  })
}

/**
 * #=确认录入报关单操作
 * @param params
 */
export function generatorDecDoc (params) {
  return request({
    url: `/sas/sasDocDecHead/generatorDecDoc`,
    method: 'get',
    params
  })
}

/**
 * #=确认录入清单操作
 * @param params
 */
export function generatorInvDoc (params) {
  return request({
    url: `/sas/sasDocDecHead/generatorInvDoc`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询sasDocDecHead
 * @param data
 */
export function getSasDocDecHeadList (data) {
  return request({
    url: `/sas/sasDocDecHead/list`,
    method: 'post',
    data
  })
}

// 查询正式表
export function setEntryRequired (params) {
  return request({
    url: `/sas/sasDocDecHead/setEntryRequired`,
    method: 'get',
    params
  })
}

/**
 * #=根据id查询sasDocDecHead
 * @param id
 */
export function getSasDocDecHeadInfo (id) {
  return request({
    url: `/sas/sasDocDecHead/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=查询其他包装种类
 * @param params
 */
export function getPackingList (params) {
  return request({
    url: `/sas/sasDocDecHead/list/selectWrapTypePack`,
    method: 'get',
    params
  })
}

/**
 * #=修改sasDocDecHead
 * @param data
 */
export function updateSasDocDecHead (data) {
  return request({
    url: `/sas/sasDocDecHead/list/update`,
    method: 'put',
    data
  })
}

/**
 * #= 查询报关单数据(isCus:字段属性 1-正式表 0-预录入表)
 * @param seqNo
 */
export function getEntry (seqNo) {
  return request({
    url: `/sas/sasDocDecHead/getEntry`,
    method: 'get',
    params: {
      rltDecSeqNo: seqNo
    }
  })
}

/* 导出 */

/**
 * #=报关数据报关表体和表头导出
 */
export function exportEntry (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecEntryList/entryExport`,
    method: 'get',
    params
  })
}

/**
 * #=报关单打印发票
 */
export function exportDocDecEntryListExcel (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecEntryList/exportDocDecEntryListExcel`,
    method: 'get',
    params
  })
}

/**
 * #=皆利士报关单打印发票
 */
export function exportDocDecEntryListExcel2 (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecEntryList/exportDocDecEntryExcel2`,
    method: 'get',
    params
  })
}

/**
 * #=报关单发票--艾默生
 */
export function exportDocDecEntryListExcelEmerson (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecEntryList/exportDocDecEntryListExcelEmerson`,
    method: 'get',
    params
  })
}

/**
 * #=导出箱单--艾默生
 */
export function exportContainerEmerson (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecContainer/exportContainerEmerson`,
    method: 'get',
    params
  })
}

/**
 * #=清单表体导出
 */
export function exportMoreInv (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecInvList/moreInvExport`,
    method: 'get',
    params
  })
}

/**
 * #=导出装箱单1
 */
export function exportContainer (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecContainer/exportContainer`,
    method: 'get',
    params
  })
}
/**
 * #=导出装箱单2
 */
export function exportContainer2 (params) {
  return downloadFile({
    url: `${baseURL}/sas/sasDocDecContainer/exportContainer`,
    method: 'get',
    params
  })
}

/**
 * #=发票打印
 */
export function getInvoice (oid) {
  return request({
    url: `/sas/sasDocDecEntryList/getInvoice`,
    method: 'get',
    params: {
      oid
    }
  })
}
