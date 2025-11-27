const localDataSource = {
  isSecret: [
    { id: '0', text: '否' },
    { id: '1', text: '是' },
  ],


  //员工状态--->select下拉框
  itemType: [
    { id: '1', text: 'kpi' },
    { id: '2', text: 'kpa' },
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
  //岗位类型
  postType: [
    { id: '1', text: 'manger' },
    { id: '2', text: 'business' },
  ],
  assessmentType: [
    { id: '1', text: '公司共用' },
    { id: '2', text: '部门共用' },
    { id: '3', text: '岗位共用' },
    { id: '4', text: '临时共用' },
  ],
}

export default localDataSource
