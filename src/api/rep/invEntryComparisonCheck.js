/** 清单报关单比对接口
 * #=清单报关单对比列表
 * #=清单报关单对比列表-导出excel
 * #=清单报关单对比详情列表
 * #=清单报关单对比详情列表-导出excel
 */
import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

const BASE_API = process.env.VUE_APP_BASE_API

/**
 * #=清单报关单对比列表
 */
export function etInvEntryList (params) {
  return request({
    url: `/rep/invEntryComparisonCheck/getInvEntryList`,
    method: 'get',
    params
  })
}

/**
 * #=清单报关单对比列表-导出excel
 */
export function exportInvEntryExcel (params) {
  downloadFile({
    url: `${BASE_API}/rep/invEntryComparisonCheck/exportInvEntryExcel`,
    params
  })
}

/**
 * #=清单报关单对比详情列表
 */
export function getInvEntryDetailList (params) {
  return request({
    url: `/rep/invEntryComparisonCheck/getInvEntryDetailList`,
    method: 'get',
    params
  })
}

/**
 * #=清单报关单对比详情列表-导出excel
 */
export function exportInvEntryDetailExcel (params) {
  downloadFile({
    url: `${BASE_API}/rep/invEntryComparisonCheck/exportInvEntryDetailExcel`,
    params
  })
}

/**
 * #=申报服务情况一览表
 */
export function selectReportingServices (params) {
  return request({
    url: `/rep/entryListStatistics/reportingServices`,
    method: 'get',
    params
  })
}

/**
 * #=申报服务情况一览表（跳转）
 */
export function selectReportingServicesInfo (params) {
  return request({
    url: `/rep/entryListStatistics/reportingServicesInfo`,
    method: 'get',
    params
  })
}

/**
 * #=导出申报服务情况一览表
 */
export function exportReportingServices (params) {
  return request({
    url: `/rep/entryListStatistics/exportReportingServices`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=导出申报服务情况一览表（跳转）
 */
export function exportReportingServicesInfo (params) {
  return request({
    url: `/rep/entryListStatistics/exportReportingServicesInfo`,
    method: 'get',
    responseType: 'blob',
    params
  })
}
