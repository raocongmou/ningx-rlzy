import request from '@/utils/request'

/**
 * #=获取【ATA单证册管理预警参数设置】信息
 */
export function getZcAtaWarnParaSet (data) {
  return request({
    url: '/zc/zcAtaWarnparaset/list',
    method: 'post',
    data
  })
}

/**
 * #=新增【ATA单证册管理预警参数】信息
 */
export function addZcAtaWarnParaSet (data) {
  return request({
    url: '/zc/zcAtaWarnparaset/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改【ATA单证册管理预警参数】信息
 */
export function updateZcAtaWarnParaSet (data) {
  return request({
    url: '/zc/zcAtaWarnparaset/list/update',
    method: 'put',
    data
  })
}
