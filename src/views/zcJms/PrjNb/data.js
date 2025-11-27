export default function () {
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
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view', disabled },
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: disabledEdit },
      { key: 'DeleteById', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled: disabledEdit },
      { key: 'Review', label: '提转复核', type: 'primary', disabled: disabledReview },
      { key: 'ViewProcess', label: '查看复核过程', type: 'primary', disabled },
    ],
    form: [
      { type: 'year', name: 'nbYear', label: '年报年度', value: '' },
      {
        type: 'daterange',
        name: 'createTime',
        groupName: ['createTimeStart', 'createTimeEnd'],
        label: '录入日期',
        value: '',
      },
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
      { minWidth: '140', prop: 'dataNo', label: '单据编号' },
      { minWidth: '120', prop: 'nbYear', label: '年报年度' },
      { minWidth: '120', prop: 'notes', label: '备注' },
      { minWidth: '120', prop: 'checkStatusName', label: '复核状态' },
      { minWidth: '120', prop: 'checkPerson', label: '复核人' },
      { minWidth: '140', prop: 'createTime', label: '录入日期' },
    ],
  }
}
