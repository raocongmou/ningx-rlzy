import request from '@/utils/request'

const baseUrl3 = '/tscp-operating/menu'
/**
 * AssessmentAppeal
 * @param {oid:deptId} params 
 */
// 获取部门列表
export function isUserMenuControl(menuId) {
    return request({
        url: `${baseUrl3}/isUserMenuControl?menuId=${menuId}`,
        method: 'post',
    })
}