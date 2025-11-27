const localDataSource = {
  isSecret: [
    { id: '0', text: '否' },
    { id: '1', text: '是' },
  ],


  //员工状态--->select下拉框
  employeeStatus: [
    { id: '1', text: '在职' },
    { id: '2', text: '离职' },
  ],
  //婚姻状态
  marryStatus: [
    { id: '1', text: '已婚' },
    { id: '2', text: '未婚' },
    { id: '3', text: '离异' },
  ],
  //政治面貌
  politicalStatus: [
    { id: '1', text: '中共党员' },
    { id: '2', text: '中共预备党员' },
    { id: '3', text: '共青团员' },
    { id: '4', text: '民主党派' },
    { id: '5', text: '群众' },
    { id: '6', text: '其他' }
  ],
  //岗位类型
  postType: [
    { id: '1', text: '管理岗' },
    { id: '2', text: '业务岗' },
  ],
  //职级
  grade: [
    { id: '1', text: '一级' },
    { id: '2', text: '二级' },
    { id: '3', text: '三级' },
    { id: '4', text: '四级' }
  ],
  //薪等
  salaryLevel: [
    { id: '1', text: '1' },
    { id: '2', text: '2' },
  ],
  //薪档
  salaryScale: [
    { id: '1', text: 'A' },
    { id: '2', text: 'B' },
    { id: '3', text: 'C' },
    { id: '4', text: 'D' },
    { id: '5', text: 'E' }
  ],
  //薪酬类型
  salaryType: [
    { id: '1', text: "year-年薪" },
    { id: '2', text: "month-月薪" }
  ],
  //健康状态
  healthStatus: [
    { id: '1', text: '健康' },
    { id: '2', text: '亚健康' },
    { id: '3', text: '身体虚弱' },
  ]
}

export default localDataSource
