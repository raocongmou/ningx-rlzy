import request from '@/utils/request'

const baseUrl = "/tscp-enterprise/assessmentStandard"
// 列表获取
export function getAssessmentStandardList(params) {
    return request({
        url:`${baseUrl}/list`,
        method:"get",
        params
    })
}
// 列表获取2
export function getAssessmentStandardList2(params) {
    return request({
        url:`${baseUrl}/assessmentStandardListByItemType`,
        method:"get",
        params
    })
}
//通过岗位获取考核项目
export function getAssessmentStandardListByPost(post) {
    return request({
        url:`${baseUrl}/assessmentStandardListByPost?post=${post}`,
        method:"get"
    })
}

// 新增
export function addAssessmentStandard(data) {
    return request({
        url:`${baseUrl}/add`,
        method:"post",
        headers: {
            'Content-Type':'application/json'
        },
        data
    })
}

// 修改
export function updateAssessmentStandard(data) {
    return request({
        url:`${baseUrl}/update`,
        method:"post",
        data
    })
}

// 删除
export function delAssessmentStandard(assessmentId) {
    return request({
        url:`${baseUrl}/delete?assessmentId=${assessmentId}`,
        method:'post',
        headers:{
            "Content-Type":"application/json"
        }
    })
}

// 获取项目信息
export function getAssessmentStandardInfo(params) {
    return request({
        url:`${baseUrl}/assessmentStandardInfo`,
        method:"get",
        params
    })
}
