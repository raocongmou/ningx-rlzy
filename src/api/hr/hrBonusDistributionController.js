import request from '@/utils/request'

/**
 *
 * @param {oid:deptId} params
 */
const BaseUrl = '/tscp-enterprise/bonusDistribution'
// 获取业务部门奖金列表
export function getBonusDistributionList (data) {
  return request({
    url: `${BaseUrl}/list`,
    method: 'post',
    data
  })
}
// BonusDistribution
// 新增部门
export function addBonusDistribution (data) {
  return request({
    url: `${BaseUrl}/add`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 修改部门
export function updateBonusDistribution (data) {
  return request({
    url: `${BaseUrl}/update`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 重新计算已发奖金
export function calculateBonusDistribution (data) {
  return request({
    url: '/tscp-enterprise/bonusDistribution/calculate',
    method: 'post',
    data
  })
}
// 部门详情
export function getBonusDistributionInfo (params) {
  return request({
    url: `${BaseUrl}/bonusDistributionInfo`,
    method: 'post',
    params
  })
}
// 删除部门
export function deleteBonusDistribution (data) {
  return request({
    url: `${BaseUrl}/delete`,
    method: 'post',
    data
  })
}
/**
 * #=批量删除
 * @param params
 */
export function delBonusDistributionList (idList) {
  return request({
    url: `${BaseUrl}/deleteByList`,
    method: 'delete',
    params: {
      idList
    },
  })
}

// 按名称查用户列表
export function getUserListByName (params) {
  return request({
    url: `${BaseUrl}/userListByName`,
    method: 'post',
    params
  })
}

/**
 * 企业中心 - 往来企业管理 - 导入往来企业
 */
export function importBonusDistribution (params) {
  return request({
    url: '/tscp-enterprise/bonusDistribution/bonusDistributionInfo/import',
    method: 'post',
    params
  })
}

//
// 获取职能部门绩效奖金列表
export function queryAssessmentDistributionList (data) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/list',
    method: 'post',
    data
  })
}
// 新增部门
export function addAssessmentDistribution (data) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/add',
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 修改部门
export function updateAssessmentDistribution (data) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/update',
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 重新计算绩效奖金
export function calculateAssessmentDistribution (data) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/calculate',
    method: 'post',
    data
  })
}
// 绩效奖金详情
export function getAssessmentDistributionInfo (params) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/assessmentDistributionInfo',
    method: 'post',
    params
  })
}
// 删除部门
export function deleteAssessmentDistribution (data) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/delete',
    method: 'post',
    data
  })
}
/**
 * #=批量删除
 * @param params
 */
export function delAssessmentDistributionList (idList) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/deleteByList',
    method: 'delete',
    params: {
      idList
    },
  })
}

/**
 * 企业中心 - 往来企业管理 - 导入往来企业
 */
export function importAssessmentDistribution (params) {
  return request({
    url: '/tscp-enterprise/assessmentDistribution/assessmentDistributionInfo/import',
    method: 'post',
    params
  })
}

// 申请审批
export function fileApply(params) {
  return request({
    url: `${BaseUrl}/fileApply`,
    method: 'post',
    params
  })
}

// 确认(同意)
export function fileAudit(data) {
  return request({
    url: `${BaseUrl}/fileAudit`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}
//不同意审批
export function fileAuditFail(data) {
  return request({
    url: `${BaseUrl}/fileAuditFail`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}

/**
 * 批量生成业务部门奖金
 * @param data
 */
export function batImport (data) {
  return request({
    url: `${BaseUrl}/batImport`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}

/**
 *  导出
 */
export function exportToExcel (params) {
  return request({
    url: `/tscp-filesystem/assessmentDistribution/export`,
    method: 'post',
    params ,
    responseType: 'blob'
  })
}
