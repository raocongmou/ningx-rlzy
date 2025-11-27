import request from '@/utils/request'
import store from '@/store'

const baseUrl4 = '/tscp-enterprise/standardCode'
// export function getStandardCode (codeName) {
//     // let standardCode = store.getters.standardCode
//     return request({
//         url: `${baseUrl4}/codeList?codeName=${codeName}`,
//         method:'get',
//     })
// }
export function getStandardCode (data) {
    // let standardCode = store.getters.standardCode
    return request({
        url: `${baseUrl4}/codeList`,
        method:'get',
        params: {
            ...data
        }
    })
}