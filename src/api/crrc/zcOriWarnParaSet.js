import request from '@/utils/request'

/**
 * 获取原产地证管理预警数据
 */
export function selectZcOriWarnParaSetList () {
  return request({
    url: '/zc/zcOriWarnParaSet/view',
    method: 'get'
  }).then(res => {
    return {
      data: [res.data]
    }
  })
}

/**
 * 获取原产地证管理预警数据
 */
export function selectZcOriWarnParaSet () {
  return request({
    url: '/zc/zcOriWarnParaSet/view',
    method: 'get'
  })
}

/**
 * 原产地证管理预警设置
 * @param data
 */
export function updateZcOriWarnParaSet (data) {
  return request({
    url: '/zc/zcOriWarnParaSet/update',
    method: 'put',
    data
  })
}
