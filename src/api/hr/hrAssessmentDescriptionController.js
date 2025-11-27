import request from '@/utils/request'

const baseURL = '/tscp-enterprise/assessmentDescription'
export function addAssessmentDescription(data) {
    return request({
        url:`${baseURL}/add`,
        method:'post',
        headers: {
            'Content-Type':'application/json'
        },
        data
    })
}

export function updateAssessmentDescription(data) {
    return request({
        url:`${baseURL}/update`,
        method:'post',
        headers: {
            'Content-Type':'application/json'
        },
        data
    })
}

export function getAssessmentDescriptionList(data) {
    return request({
        url:`${baseURL}/list`,
        method:'post',
        data
    })
}

// 详情
export function getAssessmentDescriptionInfo (params) {
  return request({
    url: `${baseURL}/assessmentDescriptionInfo`,
    method: 'post',
    params
  })
}
export function delAssessmentDescription(data) {
    return request({
        url:`${baseURL}/delete`,
        method:'post',
        data
    })
}
export function deleteAssessmentDescriptionList (idList) {
  return request({
    url: `${baseURL}/deleteByList`,
    method: 'delete',
    params: {
      idList
    },
  })
}
export function getPostList(params) {
  return request({
    url: '/tscp-enterprise/post/postList',
    method:'get',
    params
  })
}
