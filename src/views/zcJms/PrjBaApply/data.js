export default function () {
  // const h = this.$createElement
  const disabled = function ({ currentRow }) {
    return !currentRow
  }

  const disabledEdit = function ({ currentRow }) {
    return !(currentRow && !['2', '3'].includes(currentRow.checkStatus))
  }

  const disabledReview = function ({ currentRow }) {
    return !(currentRow && currentRow.checkStatus !== '3')
  }

  return {
    btnGroup: [
      // { key: 'refresh', label: '刷新', type: 'primary' },
      { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view', disabled },
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: disabledEdit },
      { key: 'DeleteById', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled: disabledEdit },
      { key: 'Review', label: '提转复核', type: 'primary', disabled: disabledReview },
      { key: 'ViewProcess', label: '查看复核过程', type: 'primary', disabled },
      { key: 'FillCusInfo', label: '同步报关单信息', type: 'primary', disabled },
    ],
    form: [
      { type: 'text', name: 'projectId', label: '政策项目编号', value: '' },
      { type: 'text', name: 'projectName', label: '政策项目名称', value: '' },
      { type: 'text', name: 'projectLocation', label: '项目所在地', value: '' },
      { type: 'text', name: 'cutId', label: '征免税证明编号', value: '' },
      { type: 'daterange', name: 'createTime', groupName: ['createTimeStart', 'createTimeEnd'], label: '录入日期' },
      {
        type: 'select',
        name: 'checkStatus',
        label: '复核状态',
        value: '',
        valueList: [
          { id: '', text: '全部' },
          { id: '1', text: '制单' },
          { id: '2', text: '待复核' },
          { id: '3', text: '已复核' },
          { id: '4', text: '退单' },
        ],
      },
    ],
    columns: [
      { minWidth: '140', prop: 'dataNo', label: '备案单据编号' },
      { minWidth: '140', prop: 'mbDataNo', label: '免表单据编号' },
      { minWidth: '120', prop: 'projectId', label: '政策项目编号' },
      { minWidth: '120', prop: 'projectName', label: '政策项目名称' },
      { minWidth: '120', prop: 'projectLocation', label: '项目所在地' },
      { minWidth: '120', prop: 'cutId', label: '征免税证明编号' },
      { minWidth: '80', prop: 'checkStatusName', label: '复核状态' },
      { minWidth: '80', prop: 'checkPerson', label: '复核人' },
      { minWidth: '140', prop: 'createTime', label: '录入日期' },
    ],
  }
}
