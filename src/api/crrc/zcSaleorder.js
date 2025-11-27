import request from '@/utils/request'

/**
 * #=销售订单表体表格关联查询
 * @param params
 */
export function selectZCSaleorderdtQg (params) {
  return request({
    url: '/zc/zcSaleorderdt/qglist',
    method: 'get',
    params
  })
}

/**
 * #=销售订单表体表格关联查询
 * @param params
 */
export function selectZCSaleorders (params) {
  return request({
    url: '/zc/zcSaleorder/selectZCSaleorders',
    method: 'get',
    params
  })
}
