import request from "@/utils/request";

const baseUrl = "/tscp-enterprise/employee/contract";
// 新增
export function addContract(data) {
  return request({
    url: `${baseUrl}/add`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
// 详情
export function getEmployeeContractInfo(params) {
  return request({
    url: `${baseUrl}/employeeContractInfo`,
    method: "post",
    params //AnnualAssessmentModelId
  });
}
// 删除
export function delContract(params) {
  return request({
    url: `${baseUrl}/delete`,
    method: "post",
    params
  });
}
export function getList(params) {
  return request({
    url: `${baseUrl}/list`,
    method: "post",
    params
  });
}

// 按名称查用户列表
export function updateContract(data) {
  return request({
    url: `${baseUrl}/update`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
// 合同自动编号-工号+2为流水号
export function getEmployeeContractNo(params) {
  return request({
    url: `/tscp-enterprise/employee/getEmployeeContractNo`,
    method: "post",
    params
  });
}
