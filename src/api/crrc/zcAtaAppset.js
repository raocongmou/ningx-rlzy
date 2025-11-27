import request from '@/utils/request'

/**
 * #=查询该机构ATA项目申请默认设置
 */
export function getZcAtaAppset () {
  return request({
    url: '/zc/zcAtaAppset/list/getZcAtaAppset',
    method: 'get'
  })
}

/**
 * #=新增出境单证册申请表默认值设置表
 * @param data
 */
export function addZcAtaAppset (data) {
  return request({
    url: '/zc/zcAtaAppset/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改出境单证册申请表默认值设置表
 * @param data
 */
export function updateZcAtaAppset (data) {
  return request({
    url: '/zc/zcAtaAppset/list/update',
    method: 'put',
    data
  })
}
