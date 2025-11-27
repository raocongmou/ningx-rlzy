/**
 * #=查询核注清单表头
 * #=查询核注清单表体
 */
import request from '@/utils/request'
// const service = '/temp2'
const service = ''

/**
 * #=查询核注清单表头
 */
export function getInvCusBscList (params) {
  return request({
    url: `${service}/inv/cus/invCusBsc/list`,
    method: 'get',
    params
  })
}

/**
 * #=查询核注清单表体
 */
export function getInvCusDtList (params) {
  return request({
    url: `${service}/inv/cus/invCusDt/list`,
    method: 'get',
    params
  })
}
