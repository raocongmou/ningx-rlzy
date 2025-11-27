import request from "@/utils/request";

const baseUrl = "/tscp-enterprise/employeeReport";

// 360度考核模板-查询
export function changeAndRewardReport(data) {
  return request({
    url: `${baseUrl}/changeAndRewardReport`,
    method: "post",
    data
  });
}
