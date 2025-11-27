import request from '@/utils/request'

// const baseApi = process.env.VUE_APP_BASE_API
const service = '/entry'
// const service = ''

/* #=====报关单日志=====# */

/**
 * #=报关单日志
 * @param params
 */
export function getEntryLog (params) {
  return request({
    url: `${service}/entry/query/entryQueryLog`,
    method: 'get',
    params
  })
}
