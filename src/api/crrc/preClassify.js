import request from '@/utils/request'

const baseUrl = '/erp/preClassify'
const baseUrl2 = '/erp/preClassifyConfig'

export function getList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    params
  })
}

// export function preClassifyAdd (params) {
//   return request({
//     url: `${baseUrl}/add`,
//     method: 'put',
//     params
//   })
// }

export function preClassifySave (data) {
  return request({
    url: `${baseUrl}/save`,
    method: 'post',
    data
  })
}

export function preClassifyCopy (params) {
  return request({
    url: `${baseUrl}/copy`,
    method: 'post',
    params
  })
}

export function preClassifyDelete (str) {
  let arr = str.split(',')
  let newArr = []
  arr.forEach(e => {
    newArr.push({ oid: e })
  })
  return request({
    url: `${baseUrl}/delete`,
    method: 'post',
    data: newArr
  })
}

export function preClassifyExport (newArr) {
  return request({
    url: `${baseUrl}/export`,
    method: 'post',
    responseType: 'blob',
    data: newArr
  })
}

export function preClassifyImport () {
  return `/api${baseUrl}/importExcel`
}

export function preClassifyConfigSave (data) {
  return request({
    url: `${baseUrl2}/save`,
    method: 'post',
    data: data
  })
}

export function preClassifyConfigList () {
  return request({
    url: `${baseUrl2}/list`
  })
}

export function codMerchClassifyList (params) {
  return request({
    baseURL: '/api/cod_cus',
    url: '/codMerchClassify/list/view',
    params
  })
}

export function declList (params) {
  /*   return new Promise((resolve, reject) => {
      resolve({
        code: 1,
        data: [
          {
            gdsMtno: '1',
            gdecd: '0101210010',
            gdsNm: '改良种用濒危野马',
            normGdsSpcfModelDesc: '1|是|3|||03|',
            gdsSpcfModelDesc: '大型',
            brandName: '悍马'
          },
          {
            gdsMtno: '2',
            gdecd: '0105941000',
            gdsNm: '超过185克改良种用鸡',
            normGdsSpcfModelDesc: '2|很大只|3|||03|',
            gdsSpcfModelDesc: '大型',
            brandName: '清远'
          },
          {
            gdsMtno: '3',
            gdecd: '9608992000',
            gdsNm: '蜡纸铁笔,钢笔杆,铅笔杆等',
            normGdsSpcfModelDesc: '1|是|8||2|03|13|',
            gdsSpcfModelDesc: '大型',
            brandName: '英雄'
          }
        ],
        message: '成功'
      })
    }) */
  return request({
    url: '/erp/erpDeclareElements/list',
    params
  })
}

export function dedList (params) {
  return request({
    url: '/erp/erpDeclareElements/listBypre',
    params
  })
}

/**
 * 暂存
 * @param data
 */
export function preClassifyTempSave (data) {
  return request({
    url: '/erp/preClassify/tempSave',
    method: 'put',
    data: data
  })
}

export function preClassifyTempSaveCheck (data) {
  return request({
    url: '/erp/preClassify/checkInfo',
    method: 'put',
    data: data
  })
}

/**
 * 批量暂存
 * @param data
 */
export function preClassifyBatchTempSave (data) {
  return request({
    url: '/erp/preClassify/batchTempSave',
    method: 'put',
    data: data
  })
}

/**
 * 补充要素
 * @param data
 */
export function preClassifyAddElement ({ oid, technicalNo, technicalName }) {
  return request({
    url: '/erp/preClassify/addElement',
    method: 'put',
    data: {
      oid,
      technicalNo,
      technicalName
    }
  })
}

/**
 * 转交
 * @param data
 */
export function preClassifyForward ({ oid, technicalNo, technicalName }) {
  return request({
    url: '/erp/preClassify/forward',
    method: 'put',
    data: {
      oid,
      technicalNo,
      technicalName
    }
  })
}

/**
 * 批量补充要素
 * @param data
 */
export function preClassifyAddBatchElement (data) {
  return request({
    url: '/erp/preClassify/addBatchElement',
    method: 'put',
    data
  })
}

/**
 * 要素补充确认
 * @param oid
 */
export function preClassifyConfirmElement (oid) {
  return request({
    url: '/erp/preClassify/confirmElement',
    method: 'put',
    params: { oid }
  })
}

/**
 * 转审
 * @param data
 */
export function preClassifyTranslate (
  {
    oid,
    approveEtpsName,
    approveName,
    approvePer,
    approveEtpsNo
  }
) {
  return request({
    url: '/erp/preClassify/translate',
    method: 'put',
    data: {
      oid,
      approveEtpsName, // 货代企业名称
      approveName, // 货代操作员名称
      approvePer, // 货代人员账号
      approveEtpsNo // 货代企业代码
    }
  })
}

/**
 * 校对-退单
 * @param oid
 */
export function preClassifyBack ({ oid, approveNote }) {
  return request({
    url: '/erp/preClassify/back',
    method: 'put',
    data: { oid, approveNote }
  })
}

/**
 * 校对-通过
 * @param oid
 */
export function preClassifyPass (oid) {
  return request({
    url: '/erp/preClassify/pass',
    method: 'put',
    data: { oid }
  })
}

/**
 * 获取部门
 */
export function getDeptList () {
  return request({
    url: '/erp/preClassify/getDeptList',
    method: 'get'
  })
}

/**
 * 根据部门获取用户
 */
export function getUserList (dept) {
  return request({
    url: '/erp/preClassify/getUserList',
    method: 'get',
    params: { dept }
  })
}
