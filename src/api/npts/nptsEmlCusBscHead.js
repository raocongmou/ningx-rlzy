import request from '@/utils/request'

const baseUrl = '/npts/NptsEmlCusBscHead'

/**
 * 分页查询
 * @param data
 */
export function getNptsEmlCusBscHeadList (data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    data,
  })
}

export function deleteByList (data) {
  return request({
    url: `${baseUrl}/deleteByList?idList=${data}`,
    method: 'delete',
  })
}

export function nptsEmlCusBscHeadView (oid) {
  return request({
    url: `${baseUrl}/list/${oid}/view`,
    method: 'get',
  })
}
