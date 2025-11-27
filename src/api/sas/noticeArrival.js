import request from '@/utils/request'

/**
 * #=分页查询到货通知单(搜索)
 * @param params
 */
export function selectZcNoticeArrivalList (params) {
  return request({
    url: '/zc/zcNoticeArrival/list',
    method: 'get',
    params
  })
}

/**
 * #=导出
 * @param data
 */
export function exportCollectCount (data) {
  return request({
    url: '/zc/zcNoticeArrival/export',
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=打印信息
 * @param params
 */
export function printList (params) {
  return request({
    url: '/zc/zcNoticeArrival/printList',
    method: 'get',
    params
  })
}

export default {
  query: selectZcNoticeArrivalList,
  export: exportCollectCount
}
