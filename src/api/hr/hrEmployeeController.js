import request from "@/utils/request";

/**
 * Base URL:172.16.0.185:9025/tscp-enterprise
 * 组织结构
 * Api => HrEmployeeController
 * **/
// url常量
const baseUr2 = "/tscp-enterprise/employee";
//1.获取员工列表(GET/employee/list)
export function getEmployeeList(params) {
  return request({
    url: `${baseUr2}/list`,
    method: "get",
    params
  });
}

export function getListByName(params) {
  return request({
    url: `${baseUr2}/listByName`,
    method: "post",
    params
  });
}

//2.新增员工(POST/employee/add)
export function addEmployee(data) {
  return request({
    url: `${baseUr2}/add`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}

//3.更新员工(POST/employee/update)
export function updateEmployee(data) {
  return request({
    url: `${baseUr2}/update`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
// 员工详情
export function getEmployeeInfo(params) {
  return request({
    url: `${baseUr2}/employeeInfo`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    params
  });
}
// 删除员工
export function delEmployee(employeeId) {
  return request({
    url: `${baseUr2}/delete?employeeId=${employeeId}`,
    method: "post"
  });
}

//
export function getEmployeeCode(deptId) {
  return request({
    url: `${baseUr2}/employeeCode?deptId=${deptId}`,
    method: "post"
  });
}

//
export function getEmployeeListByDept(params) {
  return request({
    url: `${baseUr2}/listByDept`,
    method: "get",
    params
  });
}

/**
 *  导出
 */
export function exportToExcel() {
  return request({
    url: `/tscp-filesystem/employee/export`,
    method: "post",
    responseType: "blob"
  });
}

/**
 * 用户管理明细界面函数
 * @param {*} params 
 */
// 新增
export function addSalary(data) {
  return request({
    url: `${baseUr2}/salary/add`,
    headers: {
      "Content-Type": "application/json"
    },
    method: "post",
    data
  });
}
// 修改
export function updateSalary(data) {
  return request({
    url: `${baseUr2}/salary/update`,
    headers: {
      "Content-Type": "application/json"
    },
    method: "post",
    data
  });
}
// 删除
export function deleteSalary(id) {
  return request({
    url: `${baseUr2}/salary/delete`,
    method: "post",
    params: id
  });
}
// 查阅
export function getSalaryInfo(params) {
  return request({
    url: `${baseUr2}/salary/employeeSalaryInfo`,
    method: "post",
    params
  });
}
// 列表
export function getSalaryList(params) {
  return request({
    url: `${baseUr2}/salary/list`,
    method: "post",
    params
  });
}
// 员工分级
export function updateEmployeeType1(params) {
  return request({
    url: `${baseUr2}/updateEmployeeType1`,
    method: "post",
    params
  });
}
// 维护年终述职打分占比
export function updateAuditPercent(data) {
  return request({
    url: `${baseUr2}/updateAuditPercent`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data
  });
}
// 合同到期预警
export function contractNews(params) {
  return request({
    url: `${baseUr2}/news`,
    method: "get",
    params //newsType
  });
}
