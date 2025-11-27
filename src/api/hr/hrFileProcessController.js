// /fileProcess/userTaskInfo
import request from '@/utils/request';

const baseURL = '/tscp-enterprise/fileProcess';

export function getUserTaskList(params) {
  return request({
    url: `${baseURL}/list`,
    method: 'get',
    params
  })
}
export function getUserTaskLists(idList, docType) {
  return request({
    url: `${baseURL}/userTaskList`,
    method: 'get',
    params: {
      idList,
      docType
    }
  })
}
export function getUserTaskInfo(params) {
  return request({
    url: `${baseURL}/userTaskInfo`,
    method: 'get',
    params
  })
}
export function getGzVoucherTaskInfo(params) {
  return request({
    url: `${baseURL}/gzVoucherTaskInfo`,
    method: 'get',
    params
  })
}
export function getfileTaskList(params) {
  return request({
    url: `${baseURL}/fileTaskList`,
    method: 'get',
    params
  })
}
