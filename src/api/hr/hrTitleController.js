import request from '@/utils/request'

// url常量
const baseURL = '/tscp-enterprise/standardCode'
//1.获取岗位列表
export function getTitleList(params) {
    return request({
        url: `${baseURL}/list`,
        method: 'get',
        params
    })
}

//2.新增岗位
export function addTitle(data) {
    return request({
        url: `${baseURL}/add`,
        method: 'post',
        headers: {
            'Content-Type': 'application/json'
        },
        data
    })
}

//3.更新岗位
export function updateTitle(data) {
    return request({
        url: `${baseURL}/update`,
        method: 'post',
        headers: {
            'Content-Type': 'application/json'
        },
        data
    })
}
// 岗位详情
export function getTitleInfo(params){
    return request({
        url: `${baseURL}/StandardCodeInfo`,
        method: 'get',
        params
      })
}
// 删除岗位
export function delTitle(codeId){
    return request({
        url:`${baseURL}/delete?codeId=${codeId}`,
        method:'post'
    })
}
