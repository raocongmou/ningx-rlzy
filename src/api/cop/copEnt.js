import request from '@/utils/request'

/**
 * #=查询企业性质
 */
export function getEntProperty () {
  return request({
    url: `/cop/copEnt/getEntProperty`,
    method: 'get',
  })
}
