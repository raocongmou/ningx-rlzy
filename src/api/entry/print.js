import request from '@/utils/request'

export function querycusdeclare (seqNo = '') {
  return request({
    url: '/entry/customs/cb/querycusdeclare',
    method: 'get',
    params: {
      seqNo,
    },
  })
}

/**
 * #=报关单详细
 * @param params
 */
export function getEntryInfo (params) {
  return request({
    url: `/entry/customs/cb/querycusdeclare`,
    method: 'get',
    params,
  })
}

/**
 * #=下载PDF
 * @param htmlString
 * @param fileName
 * @returns {AxiosPromise}
 */
export function htmlToPdf ({ htmlString, fileName }) {
  return request({
    url: `/sas/sasExpInfo/htmlToPdf`,
    method: 'post',
    data: {
      htmlString,
      fileName,
    },
    responseType: 'blob',
  })
}
