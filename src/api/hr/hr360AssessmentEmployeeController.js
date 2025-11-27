import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/hr360AssessmentEmployee'

// 360度考核模板-查询
export function getHr360AssessmentEmployeeList(data) {
  return request({
    url: `${baseUrl}/voucher/list`,
    method: 'post',
    data
  })
}
// 360度考核模板-删除
export function delHr360AssessmentEmployee(docEntry) {
  return request({
    url: `${baseUrl}/voucher/delete?docEntry=${docEntry}`,
    method: 'post',
  })
}
// 360度考核模板-详情
export function getHr360AssessmentEmployeeInfo(params) {
  return request({
    url: `${baseUrl}/voucher/assessmentEmployeeInfo`,
    method: 'post',
    params
  })
}
// 360度考核模板-详情
export function getHr360AssessmentEmployeeInfo2(params) {
  return request({
    url: `${baseUrl}/hr360AssessmentEmployeeInfo`,
    method: 'post',
    params
  })
}
// 360度考核模板-新增
export function addHr360AssessmentEmployee(data) {
  return request({
    url: `${baseUrl}/voucher/add`,
    method: 'post',
    data
  })
}
// 360度考核模板-修改
export function updateHr360AssessmentEmployee(data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    data
  })
}
// 360度考核模板-发布
export function publishHr360AssessmentEmployee(docEntry) {
  return request({
    url: `${baseUrl}/publish?docEntry=${docEntry}`,
    method: 'post',
  })
}
// 360度考核模板-发布
export function getEmployeeList(data) {
  return request({
    url: `${baseUrl}/voucher/employeeList`,
    method: 'post',
  })
}

// 360度考核模板-自动筛选
export function assessmentEmployeeFilter(data) {
  return request({
    url: `${baseUrl}/voucher/filter`,
    method: 'post',
    data
  })
}


// 内部客户-增加某个内部客户
/** 
 *AssessmentEmployeeItemDto *
  (body)
  {
  "auditBy": "string",
  "auditorCode": "string",
  "auditorName": "string",
  "deptId": "string",
  "deptName": "string",
  "docEntry": "string",
  "id": "string",
  "serialNo": 0
}
*/
export function addAssessmentEmployeeItem(data) {
  return request({
    url: `${baseUrl}/addAssessmentEmployeeItem`,
    headers: {
      'Content-Type':'application/json'
    },
    method: 'post',
    data
  })
}
// 内部客户-删除某个内部客户
/** 
 *id *
  string
  (query)
*/
export function deleteAssessmentEmployeeItem(id) {
  return request({
    // url: `${baseUrl}/deleteAssessmentEmployeeItem`,
    url: `${baseUrl}/deleteAssessmentEmployeeItem?id=${id}`,
    method: 'post',
    // data
  })
}
// 内部客户-某个员工的内部客户列表
/** 
 *employeeId
  string
  (query)
*/
export function getAuditorList(params) {
  return request({
    url: `${baseUrl}/voucher/auditorList`,
    method: 'post',
    params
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

// 确认(同意)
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
//不同意审批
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