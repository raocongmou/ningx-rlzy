import request from "@/utils/request";
const baseUr = "/tscp-enterprise/workDate";

// 节假日设置-列表
export function getWorkDateList(params) {
  return request({
    url: `${baseUr}/list`,
    method: "post",
    params //employeeId
  });
}
// 节假日设置-详情
export function getWorkDateInfo(params) {
  return request({
    url: `${baseUr}/workDateVoucherInfo`,
    method: "post",
    params //year1
  });
}
// 节假日设置-生成
export function newWorkDate(params) {
  return request({
    url: `${baseUr}/new`,
    params //year1
  });
}
// 节假日设置-新增
export function addWorkDate(data) {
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
export function updateWorkDate(data) {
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
export function delWorkDate(year1) {
  return request({
    url: `${baseUr}/delete?year1=${year1}`,
    method: "post"
  });
}
