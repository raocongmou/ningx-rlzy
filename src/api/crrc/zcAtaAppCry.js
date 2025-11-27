import request from '@/utils/request'

export function selectAtaAppCryList (data) {
  return request({
    url: '/zc/zcAtaAppcry/list',
    method: 'post',
    data
  })
}
export function selectAtaAppCryById (id) {
  return request({
    url: '/zc/zcAtaAppcry/list/' + id + '/view',
    method: 'get'
  })
}
export function deleteAppCryById (id) {
  return request({
    url: '/zc/zcAtaAppcry/list/' + id + '/delete',
    method: 'delete'
  })
}
export function addAtaAppCry (data) {
  return request({
    url: '/zc/zcAtaAppcry/list/add',
    method: 'post',
    data
  })
}
export function updateAtaAppCry (data) {
  return request({
    url: '/zc/zcAtaAppcry/list/update',
    method: 'put',
    data
  })
}

export default {
  selectAtaAppCryList: selectAtaAppCryList,
  addAtaAppCry: addAtaAppCry,
  updateAtaAppCry: updateAtaAppCry,
  selectAtaAppCryById: selectAtaAppCryById,
  deleteAppCryById: deleteAppCryById
}
