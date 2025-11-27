/**
 * 异常报关单统计表接口
 */
import request from '@/utils/request'

// import { downloadFile } from '@/utils/download'

/**
 * #=查询
 */
export function getList (params) {
  return request({
    url: '/rep/exceptionEntry/list',
    method: 'get',
    params
  })
}

/**
 * #=导出
 */
export function exportExcel (params) {
  return request({
    url: '/rep/exceptionEntry/exportExcel',
    method: 'get',
    responseType: 'blob',
    params
  })
}
