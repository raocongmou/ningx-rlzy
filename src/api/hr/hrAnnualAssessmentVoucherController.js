import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/annualAssessmentVoucher'

// 年终汇总考评-新增
export function addAnnualAssessmentVoucher(data) {
  return request({
    url: `${baseUrl}/add`,
    method: 'post',
    data
  })
}
// 年终汇总考评-详情
export function getAnnualAssessmentVoucherInfo(params) {
  return request({
    url: `${baseUrl}/annualAssessmentVoucherInfo`,
    method: 'post',
    params
  })
}
// 年终汇总考评-重新计算
export function annualAssessmentVoucherCalculate(params) {
  return request({
    url: `${baseUrl}/calculate`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data: params
  })
}
// 年终汇总考评-删除
export function delAnnualAssessmentVoucher(docEntry) {
  return request({
    url: `${baseUrl}/delete?docEntry=${docEntry}`,
    method: 'post',
  })
}

// 年终汇总考评-人员列表
export function getEmployeeList(year1) {
  return request({
    url: `${baseUrl}/employeeList?year1=${year1}`,
    method: 'post',
  })
}
// 年终汇总考评-查询
export function getAnnualAssessmentVoucherList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data
  })
}
// 年终汇总考评-重新取数
export function refresh(params) {
  return request({
    url: `${baseUrl}/refresh`,
    headers: {
      "Content-Type": "application/json"
    },
    method: 'post',
    data: params
  })
}

// 年终汇总考评-修改
export function updateAnnualAssessmentVoucher(data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    data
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