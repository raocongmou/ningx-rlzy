import request from '@/utils/request'

/**
 *
 * @param {oid:deptId} params
 */

// 获取部门名称列表
export function dataControlList (data) {
  return request({
    url: '/tscp-enterprise/dataControl/list',
    method: 'post',
    data
  })
}
// 新增部门
export function insertDataControl (data) {
  return request({
    url: '/tscp-enterprise/dataControl/add',
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 修改部门
export function updateDataControl (data) {
  return request({
    url: '/tscp-enterprise/dataControl/update',
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 部门详情
export function getDataControlInfo (params) {
  return request({
    url: '/tscp-enterprise/dataControl/dataControlInfo',
    method: 'post',
    params
  })
}
// 删除部门
export function deleteDataControl (data) {
  return request({
    url: '/tscp-enterprise/dataControl/delete',
    method: 'post',
    data
  })
}
/**
 * #=批量删除
 * @param params
 */
export function deleteDataControlList (idList) {
  return request({
    url: '/tscp-enterprise/dataControl/deleteByList',
    method: 'delete',
    params: {
      idList
    },
  })
}

// 按名称查用户列表
export function getUserListByName (params) {
  return request({
    url: '/tscp-enterprise/dataControl/userListByName',
    method: 'post',
    params
  })
}

// 按名称查单据所有者列表
export function getOwnerListByName (params) {
  return request({
    url: '/tscp-enterprise/dataControl/ownerListByName',
    method: 'post',
    params
  })
}
