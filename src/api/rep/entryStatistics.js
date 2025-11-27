import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====报关单统计表接口=====# */

const service = process.env.VUE_APP_BASE_API
/**
 * 列表查询
 */
export function getList (params) {
  return request({
    url: `/rep/entryListStatistics/list`,
    method: 'get',
    params
  })
}

/**
 * 汇总列表查询
 */
export function getCountList (params) {
  return request({
    url: `/rep/entryListStatistics/countList`,
    method: 'get',
    params
  })
}

/**
 * 列表打印
 */
export function getPrintData (params) {
  return request({
    url: `/rep/entryListStatistics/listAll`,
    method: 'get',
    params
  })
}

/**
 * 导出报关单统计报表
 */
export function exportExcel (params) {
  downloadFile({
    url: `${service}/rep/entryListStatistics/exportExcel`,
    method: 'get',
    params
  })
}

/**
 * 汇总导出报关单统计报表
 */
export function exportCountExcel (params) {
  downloadFile({
    url: `${service}/rep/entryListStatistics/exportCountExcel`,
    method: 'get',
    params
  })
}

/**
 * 修改报关单统计情况字段配置
 */
export function updateConfig (data) {
  return request({
    url: `/rep/entryListStatistics/updateEntryListStatisticsConfig`,
    method: 'put',
    data
  })
}

/**
 * 查询报关单统计情况字段配置
 */
export function viewConfig (params) {
  return request({
    url: `/rep/entryListStatistics/viewEntryListStatisticsConfig`,
    method: 'get',
    params
  })
}
