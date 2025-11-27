import request from '@/utils/request'
import axios from 'axios'

const localData = {}

function cacheRequest (url) {
  if (localData[url]) {
    return new Promise(resolve => {
      resolve({
        data: localData[url]
      })
    })
  } else {
    return request({
      url: url,
      method: 'get'
    }).then(res => {
      localData[url] = res.data
      return res
    })
  }
}

export function getDictionary (params) {
  const url = `/redis/getDictionary?dictionaryValue=${params}`
  return cacheRequest(url)
  /*
  return request({
    url: url,
    method: 'get'
  })
  */
}

export function getDataSource (params) {
  const url = `/redis/getDataSource?tableNames=${params}`
  return cacheRequest(url)
  /*
  return request({
    url: `/redis/getDataSource?tableNames=${params}`,
    method: 'get'
  })
  */
}

// 获取手册或账册关联已审批通过账号
export function getEmlNoList (docTypecd) {
  let url = ''
  if (docTypecd === '1') {
    url = '/ems/emsCusBsc/list/emsNoList?emsTypecd=1,5'
  } else if (docTypecd === '2') {
    url = '/npts/nptsEmlCusBsc/list/emlNoList'
  } else if (docTypecd === '3') {
    url = '/npts/nptsEmlCusBsc/list/emlNoList?emlType=D'
  }
  return request({
    url,
    method: 'get'
  })
}

// 根据企业海关编码获取企业信息
export function getEntInfo (params) {
  return request({
    url: `/cop/copEntInfo/viewCode`,
    method: 'get',
    params
  })
}

// 根据企业代码获取企业参数信息
export function getValueByCode (key) {
  return request({
    url: `/cod_cus/codCusSystemParameter/getValueByCode`,
    method: 'get',
    params: {
      setupCode: key
    }
  })
}

// 获取企业基本信息
export function getCopEnt () {
  // return request({
  //   url: `/cop/copEnt/list`,
  //   method: 'get',
  //   params: {
  //     pageSize: 10,
  //     pageNumber: 0
  //   }
  // })
  return axios.get('list.json').then(res => {
    const result = res.data
    console.log('result.list.json', result);
    return result
  })
}

// 获取关联企业信息
export function getCopEntForRelation () {
  return request({
    url: `/cop/copEntInfo/list`,
    method: 'get',
    params: {
      isManin: 'Y'
    }
  })
}

/**
 * #=获取单据号、获取企业内部编号
 * @param areaCode  监管场所
 * @param docType  业务类型
 * @param str  区分获取单据编号还是企业内部编号（seqNO || copNO）
 */
export function getBillCode (areaCode, docType, str) {
  return request({
    url: `/bill/list`,
    method: 'get',
    params: {
      applyId: '001',
      areaCode,
      docType: docType + str,
      serverType: 'c'
    }
  })
}

/**
 * #=按手册编号查询料件序号列表
 * @param {string} emlNo  手册编号
 */
export function getSelectNptsEmlCusBscByGdsSeqnoList (emlNo) {
  return request({
    url: `/npts/nptsEmlCusImg/list/selectNptsEmlCusBscByGdsSeqnoList`,
    method: 'get',
    params: {
      emlNo
    }
  })
}

/**
 * #=按物料标志查询归并后序号列表
 */
export function getSelectErpGoodsTenByGdsSeqnoList () {
  return request({
    url: `/erp/erpGoodsTen/list/selectErpGoodsTenByGdsSeqnoList`,
    method: 'get',
    params: {
      gMark: 'I'
    }
  })
}

/**
 * #=根据手册号查询正式表中的详细数据
 * @param {string} emlNo 手册号
 */
export function getNptsInfoByEmlNo (emlNo) {
  return request({
    url: `/npts/nptsEmlCusBsc/list/selectByEmlNo`,
    method: 'get',
    params: {
      emlNo
    }
  })
}

/**
 * #=根据账册号查询正式表中的详细数据
 * @param {string} emsNo 账册号
 */
export function getEmsInfoByEmsNo (emsNo) {
  return request({
    url: `/ems/emsCusBsc/list/selectByEmsNo`,
    method: 'get',
    params: {
      emsNo
    }
  })
}
