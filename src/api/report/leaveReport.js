import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/employeeReport'

// 统计报表-入职报表
export function getLeaveRepList(data) {
  return request({
    url: `${baseUrl}/leaveReport`,
    method: 'post',
    headers: {
      "Content-Type": "application/json"
    },
    data
  })
}