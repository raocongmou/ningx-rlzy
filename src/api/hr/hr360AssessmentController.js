import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/hr360Assessment'

// 360度考核模板-查询
export function getHr360AssessmentList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data
  })
}
// 360度考核模板-删除
export function delHr360Assessment(docEntry) {
  return request({
    url: `${baseUrl}/delete?docEntry=${docEntry}`,
    method: 'post',
  })
}
// 360度考核模板-详情
export function getHr360AssessmentInfo(params) {
  return request({
    url: `${baseUrl}/hr360AssessmentInfo`,
    method: 'post',
    params
  })
}
// 360度考核查询-详情
export function getHr360AssessmentQueryInfo(params) {
  return request({
    url: `${baseUrl}/employee/hr360AssessmentInfo`,
    method: 'post',
    params
  })
}
// 360度考核模板-新增
export function addHr360Assessment(data) {
  return request({
    url: `${baseUrl}/add`,
    method: 'post',
    data
  })
}
// 360度考核模板-修改
export function updateHr360Assessment(data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    data
  })
}
// 360度考核查询-查询
export function getHr360AssessmentQueryList(data) {
  return request({
    url: `${baseUrl}/employee/list`,
    method: 'post',
    headers: {
      "Content-Type": "application/json"
    },
    data
  })
}

// 360度考核模板-查询-评分人使用
export function getHr360AssessmentListByAuditor(data) {
  return request({
    url: `${baseUrl}/auditor/list`,
    method: 'post',
    data
  })
}
// 360度考核模板-详情
export function getHr360AssessmentInfoByAuditor(params) {
  return request({
    url: `${baseUrl}/auditor/hr360AssessmentInfo`,
    method: 'post',
    params
  })
}
/**
 * 
 * @param {year1 *
integer
(query)	
year1

auditBy *
string
(query)} params 
 */
// 360度考核模板-打分
export function updateFinishFlag(params) {
  return request({
    url: `${baseUrl}/updateFinishFlag`,
    method: 'post',
    params
  })
}
/**
 * 
 * @param {
integer
(query)	
year1
string
(query)
employeeId
integer
(query)	
auditorType *
(query)} params 
 */
// 360度考核模板-打分
// export function getEmployeeScore(params) {
//   return request({
//     url: `${baseUrl}/employee/hr360AssessmentInfo`,
//     method: 'post',
//     params
//   })
// }
/**
 * 
 * @param {
 * 
 integer
 (query)	
 year1
 
 employeeId *
 string
 (query)
 * 
 * } params 
 */
// 360度考核模板-查看得分
export function getScore360(params) {
  return request({
    url: `${baseUrl}/score360`,
    method: 'post',
    params
  })
}
// 360度考核-未提交提醒
export function news(params) {
  return request({
    url: `${baseUrl}/news`,
    method: 'get',
    params
  })
}
