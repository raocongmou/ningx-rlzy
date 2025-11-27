import request from '@/utils/request'

/**
 * 分页查询
 * @param data
 */
export function getRepEmsSpvBalanceImgHeadList (data) {
  return request({
    url: `/rep/repEmsSpvBalanceImgHead/list`,
    method: 'get',
    data,
  })
}

/**
 * 批量删除
 * @param data
 */
export function deleteByIds (data) {
  return request({
    url: `/rep/repEmsSpvBalanceImgHead/list?idList=${data}`,
    method: 'delete',
  })
}

export function viewRepEmsSpvBalanceImgHead (oid) {
  return request({
    url: `/rep/repEmsSpvBalanceImgHead/lis/${oid}/view`,
    method: 'get',
  })
}
