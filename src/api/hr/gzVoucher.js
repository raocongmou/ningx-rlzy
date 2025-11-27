import request from '@/utils/request'

/**
 *
 * @param {oid:deptId} params
 */

// 获取工资单列表
export function gzVoucherList (data) {
  return request({
    url: '/tscp-enterprise/gzVoucher/list',
    method: 'post',
    data
  })
}
// 账套列表
export function getAcctBookList (data) {
  return request({
    url: '/tscp-enterprise/gzVoucher/acctBookList',
    method: 'post',
    data
  })
}
// 账套定义
export function getGzDy (params) {
  return request({
    url: '/tscp-enterprise/gzVoucher/acctGzDy',
    method: 'post',
    params
  })
}
// 工资详情
export function getGzVoucherInfo (params) {
  return request({
    url: '/tscp-enterprise/gzVoucher/gzVoucherInfo',
    method: 'post',
    params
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
// 执行审批-同意
export function fileAudit(params) {
  return request({
    url: '/tscp-enterprise/gzVoucher/fileAudit',
    method: 'post',
    params
  })
}

// 执行审批-不同意
export function fileAuditFail(params) {
  return request({
    url: '/tscp-enterprise/gzVoucher/fileAuditFail',
    method: 'post',
    params
  })
}

// 批量审批(同意)
export function fileBatAudit(data) {
  return request({
    url: '/tscp-enterprise/gzVoucher/fileBatAudit',
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}

// 获取个人工资单列表
export function gzUserVoucherList (data) {
  return request({
    url: '/tscp-enterprise/gzVoucher/userGzVoucherList',
    method: 'post',
    data
  })
}

// 个人工资详情
export function getUserGzVoucherInfo (params) {
  return request({
    url: '/tscp-enterprise/gzVoucher/userGzVoucherInfo',
    method: 'post',
    params
  })
}
