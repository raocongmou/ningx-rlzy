import request from '@/utils/request'

/* #=====升级提醒已读记录表 操作接口===== */

const baseBscUrl = '/cop/copRemindLog/list' // 基础url

/**
 * #= 分页查询升级提醒已读记录表
 * @param {param} params
 */
export function getRemindLogList (params) {
  return request({
    url: `${baseBscUrl}`,
    method: 'get',
    params
  })
}

/**
 * #= 根据id查询升级提醒已读记录表
 * @param {param} id
 */
export function getRemindLogInfo (id) {
  return request({
    url: `${baseBscUrl}/${id}/view`,
    method: 'get',
  })
}

/**
 * #= 新增升级提醒已读记录表
 * @param {param} data
 */
export function addRemindLog (data) {
  return request({
    url: `${baseBscUrl}/add`,
    method: 'post',
    data
  })
}
