import request from '@/utils/request'

// url常量
const baseURL = '/tscp-enterprise/post'
//1.获取岗位列表
export function getPostList(params) {
    return request({
        url: `${baseURL}/list`,
        method: 'get',
        params
    })
}

//2.新增岗位
export function addPost(data) {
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
export function updatePost(data) {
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
export function getPostInfo(params){
    return request({
        url: `${baseURL}/postInfo`,
        method: 'get',
        params
      })
}
// 删除岗位
export function delPost(postId){
    return request({
        url:`${baseURL}/delete?postId=${postId}`,
        method:'post'
    })
}
// 岗位名称
export function getPostName(data){
    return request({
        url:`${baseURL}/postList`,
        method:'get',
        params: {
            ...data
        }
    })
}
