import request from '@/utils/request'

/* #=====企业原始单耗api===== */

const baseUrl = '/erp/erpPreUcnsDt'

/**
 * #=企业原始单耗数据下拉（账册专用 BOM版本号）
 * @param params
 */
export function getPullDown (params) {
  return request({
    url: `${baseUrl}/getPullDown`,
    method: 'get',
    params
  })
}

/**
 * #=获取企业原始单耗数据（账册专用）
 * @param params
 */
export function getErpPreUcnsDt (params) {
  return request({
    url: `${baseUrl}/getErpPreUcnsDt`,
    method: 'get',
    params
  })
}
