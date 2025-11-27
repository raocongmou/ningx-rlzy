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
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view', disabled },
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: disabledEdit },
      { key: 'DeleteById', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled: disabledEdit },
      { key: 'Review', label: '提转复核', type: 'primary', disabled: disabledReview },
      { key: 'ViewProcess', label: '查看复核过程', type: 'primary', disabled },
    ],
    form: [
      { type: 'text', name: 'cutId', label: '征免税证明编号', value: '' },
      { type: 'text', name: 'jcUseType', label: '解除监管类型', value: '' },
      { type: 'text', name: 'jcUseRsn', label: '解除监管理由', value: '' },
      { type: 'text', name: 'createTime', label: '录入日期', value: '' },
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
          { id: '4', text: '退单' }
        ]
      }
    ],
    columns: [
      { minWidth: '140', prop: 'dataNo', label: '单据编号' },
      { minWidth: '140', prop: 'cutId', label: '征免税证明编号' },
      { minWidth: '120', prop: 'jcUseType', label: '解除监管类型' },
      { minWidth: '120', prop: 'jcUseRsn', label: '解除监管理由' },
      { minWidth: '120', prop: 'checkStatusName', label: '复核状态' },
      { minWidth: '120', prop: 'checkPerson', label: '复核人' },
      { minWidth: '140', prop: 'createTime', label: '录入日期' }
    ]
  }
}
