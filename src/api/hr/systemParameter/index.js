import request from "@/utils/request";

const baseUrl = "/tscp-enterprise/systemParameter";
// 系统参数-新增
export function addSystemParameter(data) {
  return request({
    url: `${baseUrl}/add`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
// 系统参数-删除
export function delSystemParameter(params) {
  return request({
    url: `${baseUrl}/delete`,
    method: "delete",
    params //id
  });
}
// 系统参数-列表
export function getSystemParameterList(params) {
  return request({
    url: `${baseUrl}/list`,
    method: "get",
    params
  });
}
// 系统参数-详情
export function getSystemParameterInfo(params) {
  return request({
    url: `${baseUrl}/systemParameterInfo`,
    method: "get",
    params //id
  });
}
// 系统参数-列表
export function getSystemParameterInfoById(params) {
  return request({
    url: `${baseUrl}/systemParameterInfoById`,
    method: "get",
    params //parameterId
  });
}
// 系统参数-修改
export function updateSystemParameter(data) {
  return request({
    url: `${baseUrl}/update`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
