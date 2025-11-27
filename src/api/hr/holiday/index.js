import request from "@/utils/request";
const baseUr = "/tscp-enterprise/employee/holiday";

// 节假日设置-列表
export function getHolidayList(params) {
  console.log("params", params);
  return request({
    url: `${baseUr}/list?employeeId=${params.employeeId}`,
    method: "post"
    // params //employeeId
  });
}
// 节假日设置-详情
export function getHolidayInfo(params) {
  return request({
    url: `${baseUr}/employeeHolidayInfo`,
    method: "post",
    params //id
  });
}
// 节假日设置-新增
export function addHoliday(data) {
  return request({
    url: `${baseUr}/add`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data //id
  });
}
// 节假日设置-修改
export function updateHoliday(data) {
  return request({
    url: `${baseUr}/update`,
    method: "post",
    headers: {
      "Content-Type": "application/json"
    },
    data //id
  });
}
// 节假日设置-删除
export function delHoliday(id) {
  return request({
    url: `${baseUr}/delete?id=${id}`,
    method: "post"
  });
}
