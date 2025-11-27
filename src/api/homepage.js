import request from '@/utils/request'
import axios from 'axios'
const server = '/homepage'

/* #=====首页数据 api===== */

/**
 * #=系统参数设置
 * @param params
 */
export function getBusinessVolume (blsType) {
  return request({
    url: `${server}/getBusinessVolume`,
    method: 'get',
    params: {
      blsType
    }
  })
}

/**
 * #=业绩排名
 */
export function getRank (params) {
  // return request({
  //   url: '/homepage/getRank',
  //   method: 'get',
  //   params
  // })
  return axios.get('rank.json').then(res => {
    // const result = res.data
    // return result
    return res
  })
}

/**
 * #=获取待办事项
 */
export function getTaskList (params) {
  return request({
    url:  '/tscp-enterprise/fileProcess/userTask',
    method: 'get',
    params
  })
  // return axios.get('schedule.json').then(res => {
  //   const result = res.data
  //   return result
  // })
}

/**
 * #=获取异常单据信息
 */
export function getErrorBillList (params) {
  // return request({
  //   url: `${server}/getErrorDocument`,
  //   method: 'get',
  //   params
  // })
  return axios.get('error.json').then(res => {
    const result = res.data
    return result
  })
}
