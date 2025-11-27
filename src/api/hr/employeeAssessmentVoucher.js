import request from '@/utils/request'

const baseURL = '/tscp-enterprise/employeeAssessmentVoucher'
export function addEmployeeAssessmentVoucher(data) {
  return request({
    url:`${baseURL}/add`,
    method:'post',
    headers: {
      'Content-Type':'application/json'
    },
    data
  })
}

export function updateEmployeeAssessmentVoucher(data) {
  return request({
    url:`${baseURL}/update`,
    method:'post',
    headers: {
      'Content-Type':'application/json'
    },
    data
  })
}

export function getEmployeeAssessmentVoucherList(data) {
  return request({
    url:`${baseURL}/list`,
    method:'post',
    data
  })
}

// 详情
export function getEmployeeAssessmentVoucherInfo (params) {
  return request({
    url: `${baseURL}/employeeAssessmentVoucherInfo`,
    method: 'post',
    params
  })
}
export function deleteEmployeeAssessmentVoucherList(idList) {
  return request({
    url:`${baseURL}/deleteByList`,
    method:'delete',
    params: {
      idList
    },
  })
}
export function deleteEmployeeAssessmentVoucher (docEntry) {
  return request({
    url: `${baseURL}/delete?docEntry=${docEntry}`,
    method: 'post'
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
export function fileAudit(params) {
  return request({
    url: `${baseURL}/fileAudit`,
    method: 'post',
    params
  })
}
//不同意审批
export function fileAuditFail(params) {
  return request({
    url: `${baseURL}/fileAuditFail`,
    method: 'post',
    params
  })
}
//刷新
export function refresh(docEntry) {
  return request({
    url: `${baseURL}/refresh?docEntry=${docEntry}`,
    method: 'post',
  })
}


/**
 *  导出
 */
export function exportToExcel (params) {
  return request({
    url: `/tscp-filesystem/employeeAssessmentVoucher/export`,
    method: 'post',
    params ,
    responseType: 'blob'
  })
}
