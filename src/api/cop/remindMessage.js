import request from '@/utils/request'
import axios from 'axios'

/* #=====升级提醒表 操作接口===== */

const baseBscUrl = '/cop/copRemindMessage/list' // 基础url

/**
 * #= 分页查询升级提醒表
 * @param {param} params
 */
export function getRemindMessageList (params) {
  return request({
    url: `${baseBscUrl}`,
    method: 'get',
    params
  })
}

/**
 * #= 根据id删除升级提醒表
 * @param {param} id
 */
export function delRemindMessage (id) {
  return request({
    url: `${baseBscUrl}/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #= 根据id查询升级提醒表
 * @param {param} id
 */
export function getRemindMessageInfo (id) {
  return request({
    url: `${baseBscUrl}/${id}/view`,
    method: 'get',
  })
}

/**
 * #= 新增升级提醒表
 * @param {param} data
 */
export function addRemindMessage (data) {
  return request({
    url: `${baseBscUrl}/add`,
    method: 'post',
    data
  })
}

/**
 * #=获取最新需要提示的信息
 */
export function getNewRemindMessage () {
  // return request({
  //   url: `${baseBscUrl}/getNewMessage`,
  //   method: 'get',
  // })
  return axios.get('message.json').then(res => {
    const result = res.data
    return result
  })
}

/**
 * #=修改升级提醒表
 * @param {param} data
 */
export function updateRemindMessage (data) {
  return request({
    url: `${baseBscUrl}/update`,
    method: 'put',
    data
  })
}
