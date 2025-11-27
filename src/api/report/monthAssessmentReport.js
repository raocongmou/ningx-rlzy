import request from '@/utils/request'

const baseUrl = '/tscp-enterprise/employeeReport'

// 统计报表-入职报表
export function getMonthAssessmentRepList(data) {
  return request({
    url: `${baseUrl}/monthAssessmentReport`,
    method: 'post',
    headers: {
      "Content-Type": "application/json"
    },
    data
  })
}