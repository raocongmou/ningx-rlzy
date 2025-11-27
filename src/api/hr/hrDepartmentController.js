import request from '@/utils/request'

const baseUrl3 = '/tscp-enterprise/department'
/**
 * 
 * @param {oid:deptId} params 
 */
// 获取部门列表
export function getDepartmentList (params) { 
    return request({
        url:`${baseUrl3}/list`,
        method:'get',
        params
    })
}
// 获取部门名称列表
export function getDeptNameList (params) { 
    // let standardCode = store.getters.standardCode
    return request({
        url:`${baseUrl3}/departmentList`,
        method:'get',
        data: {
            // standardCode,
            ...params
        }
    })
}
// 新增部门
export function addDepartment (data) {
    return request({
        url:`${baseUrl3}/add`,
        method:'post',
        headers: {
            'Content-Type': 'application/json'
        },
        data
    })
}
// 修改部门
export function updateDepartment (data) {
    return request({
        url:`${baseUrl3}/update`,
        method:'post',
        headers: {
            'Content-Type': 'application/json'
        },
        data
    })
}
// 部门详情
export function getDepartmentInfo (params) {
    return request({
        url:`${baseUrl3}/departmentInfo`,
        method:'get',
        params
    })
}
// 删除部门
export function delDepartment (deptId) {
    return request({
        url:`${baseUrl3}/delete?deptId=${deptId}`,
        method:'post'
    })
}