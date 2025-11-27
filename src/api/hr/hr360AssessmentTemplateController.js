import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/hr360AssessmentTemplate'

// 360度考核模板-查询
export function getHr360AssessmentTemplateList(data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data
  })
}
// 360度考核模板-删除
export function delHr360AssessmentTemplate(docEntry) {
  return request({
    url: `${baseUrl}/delete?docEntry=${docEntry}`,
    method: 'post',
  })
}
// 360度考核模板-详情
export function getHr360AssessmentTemplateInfo(params) {
  return request({
    url: `${baseUrl}/hr360AssessmentTemplateInfo`,
    method: 'post',
    params
  })
}
// 360度考核模板-新增
export function addHr360AssessmentTemplate(data) {
  return request({
    url: `${baseUrl}/add`,
    method: 'post',
    data
  })
}
// 360度考核模板-修改
export function updateHr360AssessmentTemplate(data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'post',
    data
  })
}