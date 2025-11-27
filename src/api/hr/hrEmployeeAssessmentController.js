import request from "@/utils/request";

const baseURL = "/tscp-enterprise/employeeAssessment";

export function addEmployeeAssessment(data) {
  return request({
    url: `${baseURL}/add`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}

export function updateEmployeeAssessment(data) {
  return request({
    url: `${baseURL}/update`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}

export function getEmployeeAssessmentList(data) {
  return request({
    url: `${baseURL}/list`,
    method: "post",
    data
  });
}

// 详情
export function getEmployeeAssessmentInfo(params) {
  return request({
    url: `${baseURL}/employeeAssessmentInfo`,
    method: "post",
    params
  });
}
export function delEmployeeAssessment(data) {
  return request({
    url: `${baseURL}/delete`,
    method: "post",
    data
  });
}
export function deleteEmployeeAssessmentList(docEntry) {
  return request({
    url: `${baseURL}/delete?docEntry=${docEntry}`,
    method: "post"
  });
}
export function getPostList(params) {
  return request({
    url: "/tscp-enterprise/post/postList",
    method: "get",
    params
  });
}

// 申请审批
export function fileApply(params) {
  return request({
    url: `${baseURL}/fileApply`,
    method: "post",
    params
  });
}
// 调入月度计划表计划
export function resultList(data) {
  return request({
    url: `${baseURL}/resultList`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
//得分确认
export function updateConfirmFlag(params) {
  return request({
    url: `${baseURL}/updateConfirmFlag`,
    method: "post",
    params
  });
}
//内容确认
export function updateContentConfirmFlag(params) {
  return request({
    url: `${baseURL}/updateEmployeeAssessmentContentConfirmFlag`,
    method: "post",
    params
  });
}
// 确认(同意)
export function fileAudit(data) {
  return request({
    url: `${baseURL}/fileAudit`,
    headers: {
      "Content-Type": "application/json"
    },
    method: "post",
    data
  });
}
// 批量审批(同意)
export function fileBatAudit(data) {
  return request({
    url: `${baseURL}/fileBatAudit`,
    headers: {
      "Content-Type": "application/json"
    },
    method: "post",
    data
  });
}
//不同意审批
export function fileAuditFail(data) {
  return request({
    url: `${baseURL}/fileAuditFail`,
    headers: {
      "Content-Type": "application/json"
    },
    method: "post",
    data
  });
}
export function getScoreNews(params) {
  return request({
    url: `${baseURL}/scoreNews`,
    method: "post",
    params
  });
}
// 月度考核-未打分预警
export function getConfirmNews() {
  return request({
    url: `${baseURL}/confirmNews`,
    method: "post"
  });
}
// 月度考核-未做月度考核预警
export function getDelayNews() {
  return request({
    url: `${baseURL}/delayNews`,
    method: "post"
  });
}
