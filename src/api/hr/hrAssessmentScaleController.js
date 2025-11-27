import request from '@/utils/request'

const baseURL = '/tscp-enterprise/ScoreStandard'
export function addAssessmentScale(data) {
    return request({
        url:`${baseURL}/add`,
        method:'post',
        headers: {
            'Content-Type':'application/json'
        },
        data
    })
}

export function updateAssessmentScale(data) {
    return request({
        url:`${baseURL}/update`,
        method:'post',
        headers: {
            'Content-Type':'application/json'
        },
        data
    })
}

export function getAssessmentScaleList(data) {
    return request({
        url:`${baseURL}/list`,
        method:'post',
        data
    })
}

// 详情
export function getAssessmentScaleInfo (params) {
  return request({
    url: `${baseURL}/scoreStandardInfo`,
    method: 'post',
    params
  })
}
export function delAssessmentScale(data) {
    return request({
        url:`${baseURL}/delete`,
        method:'post',
        data
    })
}
export function deleteAssessmentScaleList (idList) {
  return request({
    url: '/tscp-enterprise/ScoreStandard/deleteByList',
    method: 'delete',
    params: {
      idList
    },
  })
}
// export function getPostList(params) {
//   return request({
//     url: '/tscp-enterprise/post/postList',
//     method:'get',
//     params
//   })
// }
