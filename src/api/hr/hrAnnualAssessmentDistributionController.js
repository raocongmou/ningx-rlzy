import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/annualAssessmentDistribution'

// 360度考核模板-查询
export function getAnnualAssessmentDistributionList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    headers: {
      "Content-Type": "application/json"
    },
    data
  })
}
// 360度考核模板-删除
export function delAnnualAssessmentDistribution(docEntry) {
  return request({
    url: `${baseUrl}/delete?docEntry=${docEntry}`,
    method: 'post',
  })
}
// 360度考核模板-详情
export function getAnnualAssessmentDistributionInfo(params) {
  return request({
    url: `${baseUrl}/annualAssessmentDistributionInfo`,
    method: 'post',
    params
  })
}
// 360度考核模板-新增
export function addAnnualAssessmentDistribution(data) {
  return request({
    url: `${baseUrl}/add`,
    method: 'post',
    data
  })
}
// 360度考核模板-修改
export function updateAnnualAssessmentDistribution(data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    data
  })
}
// 360度考核模板-修改
export function initEmployeeList(data) {
  return request({
    url: `${baseUrl}/employeeList`,
    method: 'post',
    data
  })
}
// 360度考核模板-重新计算
export function annualAssessmentDistributionCalculate(params) {
  return request({
    url: `${baseUrl}/calculate`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data: params
  })
}
// 申请审批
export function fileApply(params) {
  return request({
    url: `${baseUrl}/fileApply`,
    method: 'post',
    params
  })
}

// // 确认(同意)
export function fileAudit(data) {
  return request({
    url: `${baseUrl}/fileAudit`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}
// //不同意审批
export function fileAuditFail(data) {
  return request({
    url: `${baseUrl}/fileAuditFail`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}

/**
 * 年终奖 - 导入奖励金额
 */
export function importYearlyBonusInfo (params) {
  return request({
    url: '/tscp-enterprise/annualAssessmentDistribution/importYearlyBonusInfo',
    method: 'post',
    params
  })
}

/**
 *  导出
 */
export function exportToExcel(params) {
  return request({
    url: `/tscp-filesystem/annualAssessmentDistribution/export`,
    method: 'post',
    params ,
    responseType: 'blob'
  })
}
