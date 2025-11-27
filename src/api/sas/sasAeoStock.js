import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'
import { downloadFile } from '@/utils/download'

/* #=====出入库单据表 操作接口===== */

const baseApi = process.env.VUE_APP_BASE_API

/**
 * #=分页查询出入库单据表
 * @param params
 */
export function getAeoStockList (params) {
  return request({
    url: `/sas/sasAeoStock/list`,
    method: 'get',
    params
  })
}

/**
 * #=批量删除出入库单据表
 * @param idList
 */
export function deleteByList (idList) {
  return request({
    url: `/sas/sasAeoStock/list/deleteByList`,
    method: 'delete',
    data: {
      idList
    }
  })
}

/**
 * #=根据id查询出入库单据表
 * @param id
 */
export function viewById (id) {
  return request({
    url: `/sas/sasAeoStock/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=新增出入库单据表
 * @param data
 */
export function addList (data) {
  return request({
    url: `/sas/sasAeoStock/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=修改出入库单据表
 * @param data
 */
export function updateList (data) {
  return request({
    url: `/sas/sasAeoStock/list/update`,
    method: 'post',
    data
  })
}

/**
 * #=获取最大的出入库单编号
 * @param {string} type - 出入库类型I=入库，E=出库
 */
export function getMaxSasStockNo (type) {
  return request({
    url: `/sas/sasAeoStock/list/getMaxSasStockNo`,
    method: 'get',
    params: {
      type
    }
  })
}

/**
 * #=导入出入库单Excel
 * @param data
 */
export function importList (data) {
  return request({
    url: `/sas/sasAeoStock/list/import`,
    method: 'post',
    data
  })
}

/**
 * #=导出Excel(汇总)
 * @param params
 */
export function exportStockDetailExcel (params) {
  downloadFile({
    url: `${baseApi}/sas/sasAeoStock/list/exportStockDetailExcel`,
    method: 'get',
    params
  })
}

/**
 * #=导出Excel
 * @param params
 */
export function exportList (params) {
  downloadFile({
    url: `${baseApi}/sas/sasAeoStock/list/exportExcel`,
    method: 'get',
    params
  })
}

/**
 * #=导入出入库单Excel
 * @param params
 */
export function getImportUrl (params) {
  return `${baseApi}/sas/sasAeoStock/list/import?${JsonSerialize(params)}`
}

/**
 * #=进出核注清单关联出入库单据(汇总)表
 * @param params
 */
export function selectStockDetail (params) {
  return request({
    url: `/sas/sasAeoStock/selectStockDetail`,
    method: 'get',
    params
  })
}

/**
 * #=生成进出口资料
 * @param params
 */
export function generateDoc (params) {
  return request({
    url: `/sas/sasAeoStock/list/generateDoc`,
    method: 'post',
    params
  })
}
