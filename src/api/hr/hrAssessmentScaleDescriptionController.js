import request from '@/utils/request'

//hr公司部门接口
// 
const baseUrl3 = '/tscp-enterprise/assessmentScaleDescription'

export function getAssessmentScaleDescriptionList(data) { 
    return request({
        url:`${baseUrl3}/list`,
        method:'post',
        data
    })
}
// 通过companyId查找这一行数据
export function getCompanyInfo(data) {
    return request({
        url:`${baseUrl3}/assessmentScaleDescriptionInfo`,
        method:'post',
        data
    })
}
// 新增
export function addAssessmentScaleDescription(data) {
    return request({ 
        url:`${baseUrl3}/add`,
        method:'post',
        headers: {
            'Content-Type':'application/json'
        }, 
        data
    })
}
// // 删除
// export function delAssessmentScaleDescription(companyId) {
//     return request({
//         url:`${baseUrl3}/delete?companyId=${companyId}`,
//         method:'post',
//         headers:{
//             "Content-Type":"application/json"
//         }
//     })
// }
/**
 * #=批量删除
 * @param params
 */
export function deleteAssessmentScaleDescriptionList (idList) {
    return request({
      url: `${baseUrl3}/deleteByList`,
      method: 'delete',
      params: {
        idList
      },
    })
  }
// 修改
export function updateAssessmentScaleDescription(data){
    return request({
        url:`${baseUrl3}/update`,
        method:'post',
        data
    })
}
// 获取公司名称列表
// export function getCompanyNameList (params) { 
//     // let standardCode = store.getters.standardCode
//     return request({
//         url:`${baseUrl3}/companyList`,
//         method:'get',
//         data: {
//             // standardCode,
//             ...params
//         }
//     })
// }
