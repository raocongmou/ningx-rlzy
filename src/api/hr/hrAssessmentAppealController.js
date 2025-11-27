import request from '@/utils/request'

const baseUrl3 = '/tscp-enterprise/assessmentAppeal'
/**
 * AssessmentAppeal
 * @param {oid:deptId} params 
 */
// 获取部门列表
export function getAssessmentAppealList(data) {
    return request({
        url: `${baseUrl3}/list`,
        method: 'post',
        data
    })
}
// 获取部门名称列表
// export function getDeptNameList (params) { 
//     // let standardCode = store.getters.standardCode
//     return request({
//         url:`${baseUrl3}/departmentList`,
//         method:'get',
//         data: {
//             // standardCode,
//             ...params
//         }
//     })
// }
// 新增部门
export function addAssessmentAppeal(data) {
    return request({
        url: `${baseUrl3}/add`,
        method: 'post',
        headers: {
            'Content-Type': 'application/json'
        },
        data
    })
}
// 修改部门
export function updateAssessmentAppeal(data) {
    return request({
        url: `${baseUrl3}/update`,
        method: 'post',
        headers: {
            'Content-Type': 'application/json'
        },
        data
    })
}
// 部门详情
export function getAssessmentAppealInfo(params) {
    return request({
        url: `${baseUrl3}/assessmentAppealInfo`,
        method: 'post',
        params
    })
}
// 删除部门
export function delAssessmentAppea(deptId) {
    return request({
        url: `${baseUrl3}/delete?deptId=${deptId}`,
        method: 'post'
    })
}
// 考核申诉-考核申诉详情
export function assessmentAppealInfoByRef(params) {
    return request({
        url: `${baseUrl3}/assessmentAppealInfoByRef`,
        method: 'post',
        params
    })
}
// 申请审批
export function fileApply(params) {
    return request({
        url: `${baseUrl3}/fileApply`,
        method: 'post',
        params
    })
}
// 确认(同意)
export function fileAudit(data) {
    return request({
        url: `${baseUrl3}/fileAudit`,
        headers: {
            'Content-Type':'application/json'
          },
        method: 'post',
        data
    })
}
//不同意审批
export function fileAuditFail(data) {
    return request({
        url: `${baseUrl3}/fileAuditFail`,
        headers: {
            'Content-Type':'application/json'
          },
        method: 'post',
        data
    })
}