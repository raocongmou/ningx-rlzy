const localDataSource = {
  isSecret: [
    { id: '0', text: '否' },
    { id: '1', text: '是' },
  ],


  //员工状态--->select下拉框
  employeeStatus: [
    { id: '1', text: '全职' },
    { id: '2', text: '聘用' },
    { id: '3', text: '兼职' },
    { id: '4', text: '离职' },
    { id: '5', text: '劳务派遣' },
    { id: '6', text: '实习' },
    { id: '7', text: '退休返聘' },
  ],
  //婚姻状态
  marryStatus: [
    { id: '1', text: '已婚' },
    { id: '2', text: '未婚' },
    { id: '3', text: '离异' },
  ],
  //人员分级
  type1List: [
    { codeId: '1', codeValue: '经理' },
    { codeId: '2', codeValue: '副经理' },
    { codeId: '3', codeValue: '主管' },
    { codeId: '4', codeValue: '员工' },
    { codeId: '9', codeValue: '总经理室领导' },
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
  //岗位类型
  rewardFlagList: [
    { codeId: '1', codeValue: '奖励' },
    { codeId: '2', codeValue: '惩罚' }
  ],
  //职级
  grade: [
    { id: '1', text: '一级' },
    { id: '2', text: '二级' },
    { id: '3', text: '三级' },
    { id: '4', text: '四级' },
    { id: '5', text: '五级' },
    { id: '6', text: '六级' },
    { id: '7', text: '七级' },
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
  ],
  gender: [
    {id: '1', text: '男'},
    {id: '2', text: '女'}
  ]
}

export default localDataSource
