import request from '@/utils/request'

const baseUrl = '/erp/erpPrePrice'

/**
 * #=获取列表
 */
export function getList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data: params
  })
}

/**
 * #=导出
 */
export function exportExcel (data) {
  return request({
    url: `${baseUrl}/list/export?pageSize=2147483647`,
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=统计
 */
export function statistics () {
  return request({
    url: `${baseUrl}/statistics`,
    method: 'post'
  })
}
