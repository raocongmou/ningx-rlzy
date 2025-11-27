import request from '@/utils/request'

const baseURL = '/tscp-enterprise/employeeSchedule'
export function addEmployeeAssessment(data) {
  return request({
    url: `${baseURL}/add`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}

export function updateEmployeeAssessment(data) {
  return request({
    url: `${baseURL}/update`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}

export function getEmployeeAssessmentList(data) {
  return request({
    url: `${baseURL}/list`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}

// 详情
export function getEmployeeAssessmentInfo(params) {
  return request({
    url: `${baseURL}/employeeScheduleInfo`,
    method: 'post',
    params
  })
}
// 详情
export function employeeScheduleInfoByMonth(params) {
  return request({
    url: `${baseURL}/employeeScheduleInfoByMonth1`,
    method: 'post',
    params
  })
}
export function delEmployeeAssessment(data) {
  return request({
    url: `${baseURL}/delete`,
    method: 'post',
    data
  })
}
export function deleteEmployeeAssessmentList(docEntry) {
  return request({
    url: `${baseURL}/delete?docEntry=${docEntry}`,
    method: 'post'
  })
}
export function getPostList(params) {
  return request({
    url: '/tscp-enterprise/post/postList',
    method: 'get',
    params
  })
}
// 申请审批
export function fileApply(params) {
  return request({
    url: `${baseURL}/fileApply`,
    method: 'post',
    params
  })
}

// 确认(同意)
export function fileAudit(data) {
  return request({
    url: `${baseURL}/fileAudit`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}

// 批量审批(同意)
export function fileBatAudit(data) {
  return request({
    url: `${baseURL}/fileBatAudit`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}

export function getEmployeeScheduleInfoByMonth1(params) {
  return request({
    url:`${baseURL}/employeeScheduleInfoByMonth1`,
    method: 'post',
    params
  })
}
//不同意审批
export function fileAuditFail(data) {
  return request({
    url: `${baseURL}/fileAuditFail`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}
// 首页待办事项
export function delayNews(params) {
  return request({
    url: `${baseURL}/delayNews`,
    method: 'post',
    params
  })
}
// 月度计划驳回预警
export function rejectNews(params) {
  return request({
    url: `${baseURL}/news`,
    method: 'post',
    params
  })
}

/**
 *  导出
 */
export function exportToExcel (params) {
  return request({
    url: `/tscp-filesystem/employeeSchedule/export`,
    method: 'post',
    params ,
    responseType: 'blob'
  })
}
