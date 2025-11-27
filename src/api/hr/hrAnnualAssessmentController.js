import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/annualAssessment'

// 360度考核模板-查询
export function getAnnualAssessmentList(data) {
  return request({
    url: `${baseUrl}/list`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data
  })
}
// 360度考核模板-删除
export function delAnnualAssessment(docEntry) {
  return request({
    url: `${baseUrl}/delete?docEntry=${docEntry}`,
    method: 'post',
  })
}
// 360度考核模板-详情
export function getAnnualAssessmentInfo(params) {
  return request({
    url: `${baseUrl}/hrAnnualAssessmentInfo`,
    method: 'post',
    params
  })
}
// 360度考核模板-新增
export function addAnnualAssessment(data) {
  return request({
    url: `${baseUrl}/add`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data
  })
}
// 360度考核模板-修改
export function updateAnnualAssessment(data) {
  return request({
    url: `${baseUrl}/update`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data
  })
}
// 360度考核模板-岗位类型
export function getAnnualAssessmentScorePercent(type1) {
  return request({
    url: `${baseUrl}/annualAssessmentScorePercent?type1=${type1}`,
    method: 'post',
  })
}

// 年终述职-得分查询
export function getTaskList(params) {
  return request({
    url: `${baseUrl}/taskList`,
    method: 'get',
    params
  })
}
// 360度考核模板-审批同意
export function fileAudit(data) {
  return request({
    url: `${baseUrl}/fileAudit`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data
  })
}
// 360度考核模板-审批不同意
export function fileAuditFail(data) {
  return request({
    url: `${baseUrl}/fileAuditFail`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data
  })
}
// 360度考核模板-申请审批
export function fileApply(params) {
  return request({
    url: `${baseUrl}/fileApply`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    params
  })
}