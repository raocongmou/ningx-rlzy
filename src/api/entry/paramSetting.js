import request from '@/utils/request'
import { GetQueryString } from '@/utils'

// 逻辑参数配置---列表查询
export function setSearch (params) {
  return request({
    url: `/cod/platformruleconf/queryObjCheckConfs`,
    method: 'get',
    params: {
      ...params,
      platform: GetQueryString('inputCopNo'),
    }
  })
}

// 逻辑参数配置---保存信息
export function saveFrom (data) {
  return request({
    url: `/cod/platformruleconf/insertBatch`,
    method: 'post',
    data: {
      codPlatformRuleConfs: data,
      platform: GetQueryString('inputCopNo'),
    }
  })
}
