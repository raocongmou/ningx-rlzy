import request from '@/utils/request'

/**
 * #=查询该机构减免税项目申请默认设置
 */
export function getZcJmsPrjbaset () {
  return request({
    url: '/zc/zcJmsPrjbaset/list/getZcJmsPrjbaset',
    method: 'get'
  })
}

/**
 * #=新增减免税项目申请默认设置表
 * @param data
 */
export function addZcJmsPrjbaset (data) {
  return request({
    url: '/zc/zcJmsPrjbaset/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改减免税项目申请默认设置表
 * @param data
 */
export function updateZcJmsPrjbaset (data) {
  return request({
    url: '/zc/zcJmsPrjbaset/list/update',
    method: 'put',
    data
  })
}
