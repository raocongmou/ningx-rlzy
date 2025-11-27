import request from '@/utils/request'
import axios from 'axios'
/**
 * #=首页接口获取列表数据
 * @param params
 */
export function getNewsList ({ newsType }) {
  // return request({
  //   url: '/zc/zcNewslist/list/getNewsList',
  //   method: 'get',
  //   params: {
  //     newsType,
  //     baselocation: window.location.origin
  //   }
  // })
  // return axios.get('news.json').then(res => {
  //   const result = res.data
  //   return result
  // })
  return request({
    url: '/tscp-enterprise/employee/news',
    method: 'get',
    params: {
      newsType
    }
  })
}
