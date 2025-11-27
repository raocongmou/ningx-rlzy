import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/annualAssessmentModel'
// 新增
export function addAnnualAssessmentModel(data) {
  return request({
    url: `${baseUrl}/add`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 详情
export function getAnnualAssessmentModelInfo(params) {
  return request({
    url: `${baseUrl}/annualAssessmentModelInfo`,
    method: 'get',
    params//AnnualAssessmentModelId
  })
}
// 列表数据
export function getAnnualAssessmentModelList (data) {
  return request({
    url: `${baseUrl}/annualAssessmentModelList`,
    method: 'get',
    data
  })
}
// 删除
export function delAnnualAssessmentModel(id) {
  return request({
    url: `${baseUrl}/delete?AnnualAssessmentModelId=${id}`,
    method: 'post',
  })
}
// 删除部门
export function deleteByList(idList) {
  return request({
    url: `${baseUrl}/deleteByList`,
    method: 'delete',
    params: {
      ...idList
    }
  })
}
export function getList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

// 按名称查用户列表
export function updateAnnualAssessmentModel (data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    data
  })
}

// "deptCode": "string",
// "deptId": "string",
// "deptName": "string",
// "employeeCode": "string",
// "employeeId": "string",
// "employeeName": "string",
// "id": "string",
// "oid": "string",
// "ownerId": "string",
// "ownerId2": "string",
// "ownerName": "string",
// "ownerName2": "string",
// "ownerPercent": 0,
// "ownerPercent2": 0,
// "ownerType": "string",
// "ownerType2": "string"