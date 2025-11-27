import request from '@/utils/request'

/* #=====日志查询api===== */

/**
 * #=分页查询optLog
 */
export function getOptLogDataList (params) {
  return request({
    url: '/cop/optLog/list',
    method: 'get',
    params
  })
}
