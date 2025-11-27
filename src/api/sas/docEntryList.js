import request from '@/utils/request'

/* #=====报关数据报关表体接口api===== */

/**
 * #=报关数据报关表体和表头导出
 * @param data
 */
export function entryExport (data) {
  return request({
    url: '/sas/sasDocDecEntryList/entryExport',
    method: 'get',
    data
  })
}

/**
 * #=分页查询sasDocDecEntryList
 * @param data
 */
export function getSasDocDecEntryList (data) {
  return request({
    url: `/sas/sasDocDecEntryList/list`,
    method: 'post',
    data
  })
}

/**
 * #=根据id查询sasDocDecEntryList
 * @param id
 */
export function getSasDocDecEntrInfo (id) {
  return request({
    url: `/sas/sasDocDecEntryList/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=导出装箱单1
 * @param data
 */
export function exportContainerOne (data) {
  return request({
    url: `/sas/sasDocDecContainer/exportContainerOne`,
    method: 'get',
    data
  })
}

/**
 * #=装箱单4导出excel
 * @param data
 */
export function exportDocPackageListExcel (data) {
  return request({
    url: `/sas/sasDocDecContainer/exportDocPackageListExcel`,
    method: 'get',
    data
  })
}

/**
 * #=分页查询sasDocDecContainer
 * @param data
 */
export function getSasDocDecContainer (data) {
  return request({
    url: `/sas/sasDocDecContainer/list`,
    method: 'post',
    data
  })
}

/**
 * #=根据id查询sasDocDecContainer
 * @param id
 */
export function getSasDocDecContainerInfo (id) {
  return request({
    url: `/sas/sasDocDecContainer/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=装箱单分页查询
 * @param params
 */
export function getPackingList (params) {
  return request({
    url: `/sas/sasDocDecContainer/packingList`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询sasDocDecInvList
 * @param data
 */
export function sasDocDecInvList (data) {
  return request({
    url: `/sas/sasDocDecInvList/list`,
    method: 'post',
    data
  })
}

/**
 * #=报关单草单pdf打印预览接口
 * @param oid
 */
export function exportPrint (oid) {
  return request({
    url: `/sas/sasDocDecEntryList/exportPrint`,
    method: 'get',
    params: {
      oid
    }
  })
}
