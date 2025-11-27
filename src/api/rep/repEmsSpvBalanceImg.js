import request from '@/utils/request'

/**
 * 分页查询
 * @param params
 */
export function getrepEmsSpvBalanceImgList (params) {
  return request({
    url: `/rep/repEmsSpvBalanceImg/list`,
    method: 'get',
    params,
  })
}
