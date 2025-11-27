import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====出口耗用明细表api===== */

const baseUrl = '/rep/outConsumeDetailed'
const service = process.env.VUE_APP_BASE_API

/**
 * #=分页查询出口耗用明细表
 * @param params
 */
export function getExecution (params) {
  return request({
    url: `${baseUrl}/list/getExecution`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询出口耗用明细表_料号级
 * @param params
 */
export function getExecutionForEnt (params) {
  return request({
    url: `${baseUrl}/list/getExecutionForEnt`,
    method: 'get',
    params
  })
}

/**
 * 出口耗用明细表导出
 * @param params
 */
export function exportExecutionExcel (params) {
  const url = `${service + baseUrl}/list/exportExecutionExcel`
  downloadFile({
    url,
    params
  })
}

/**
 * 出口耗用明细表导出_料号级
 * @param params
 */
export function exportExecutionExcelForEnt (params) {
  const url = `${service + baseUrl}/list/exportExecutionExcelForEnt`
  downloadFile({
    url,
    params
  })
}

/**
 * #=打印出口耗用明细表
 * @param params
 */
export function getPrintDataByMarkcd (params) {
  return request({
    url: `${baseUrl}/list/printExecution`,
    method: 'get',
    params
  })
}

/**
 * #=打印出口耗用明细表_料号级
 * @param params
 */
export function getPrintDataByMarkcdForEnt (params) {
  return request({
    url: `${baseUrl}/list/printExecutionForEnt`,
    method: 'get',
    params
  })
}

/**
 * 获取加贸账册编号
 * @param showType 是否显示过期数据
 */
export function emsNoList (showType) {
  return request({
    url: `/rep/exgExecution/emsNoList?showType=${showType}`,
    method: 'get'
  })
}

/**
 * 获取加贸账册编号
 * @param showType 是否显示过期数据
 */
export function emlNoList (showType) {
  return request({
    url: `/rep/nptsExgExecution/emlNoList?showType=${showType}`,
    method: 'get'
  })
}
