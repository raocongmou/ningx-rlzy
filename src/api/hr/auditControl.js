import request from '@/utils/request'

/**
 *
 * @param {oid:deptId} params
 */

// 获取部门名称列表
export function auditControlList (data) {
  return request({
    url: '/tscp-enterprise/auditControl/list',
    method: 'post',
    data
  })
}
// 新增部门
export function insertAuditControl (data) {
  return request({
    url: '/tscp-enterprise/auditControl/add',
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 修改部门
export function updateAuditControl (data) {
  return request({
    url: '/tscp-enterprise/auditControl/update',
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 部门详情
export function getAuditControlInfo (params) {
  return request({
    url: '/tscp-enterprise/auditControl/auditControlInfo',
    method: 'post',
    params
  })
}
// 删除部门
export function deleteAuditControl (data) {
  return request({
    url: '/tscp-enterprise/auditControl/delete',
    method: 'post',
    data
  })
}
/**
 * #=批量删除
 * @param params
 */
export function deleteAuditControlList (idList) {
  return request({
    url: '/tscp-enterprise/auditControl/deleteByList',
    method: 'delete',
    params: {
      idList
    },
  })
}

// 按名称查用户列表
export function getUserListByName (params) {
  return request({
    url: '/tscp-enterprise/auditControl/userListByName',
    method: 'post',
    params
  })
}

