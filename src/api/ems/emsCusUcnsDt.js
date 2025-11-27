import request from '@/utils/request'

const baseUrl = '/ems/emsCusUcnsDt'

/**
 * #=新增选中的单损耗
 */
export function emsCusUcnsDtList (params) {
  return request({
    url: `${baseUrl}/ucnsDtList`,
    method: 'get',
    params
  })
}

/**
 * #=企业单耗数据下拉(单耗版本号)
 */
export function getEmsCusUcnsDtPullDown (params) {
  return request({
    url: `${baseUrl}/getPullDown`,
    method: 'get',
    params
  })
}
