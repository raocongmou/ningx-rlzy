import request from '@/utils/request'

//hr公司部门接口
// 
const baseUrl3 = '/tscp-enterprise/company'

export function getCompanyList(params) { 
    return request({
        url:`${baseUrl3}/list`,
        method:'get',
        params
    })
}
// 通过companyId查找这一行数据
export function getCompanyInfo(params) {
    return request({
        url:`${baseUrl3}/companyInfo`,
        method:'get',
        params
    })
}
// 新增
export function addCompany(data) {
    return request({ 
        url:`${baseUrl3}/add`,
        method:'post',
        headers: {
            'Content-Type':'application/json'
        }, 
        data
    })
}
// 删除
export function delCompany(companyId) {
    return request({
        url:`${baseUrl3}/delete?companyId=${companyId}`,
        method:'post',
        headers:{
            "Content-Type":"application/json"
        }
    })
}
// 修改
export function updateCompany(data){
    return request({
        url:`${baseUrl3}/update`,
        method:'post',
        data
    })
}
// 获取公司名称列表
export function getCompanyNameList (params) { 
    // let standardCode = store.getters.standardCode
    return request({
        url:`${baseUrl3}/companyList`,
        method:'get',
        data: {
            // standardCode,
            ...params
        }
    })
}
