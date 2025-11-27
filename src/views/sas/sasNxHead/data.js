export default function () {
  const disabled = function ({ currentRow }) {
    return !currentRow
  }
  return {
    btnGroup: [
      // { key: 'refresh', label: '刷新', type: 'primary' },
      { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view', disabled },
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'DeleteById', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
      { key: 'Review', label: '提转复核', type: 'primary', disabled },
    ],
    form: [
      { type: 'text', name: 'seqNo', label: '业务单据编号', value: '' },
      { type: 'hidden', name: 'purtuceNo', label: '手账册编号', value: '' },
      { type: 'daterange', name: 'createTime', groupName: ['createTimeStart', 'createTimeEnd'], label: '申请日期' },
      { type: 'text', name: 'etpsInnerInvtNo', label: '清单编号', value: '' },
      { type: 'text', name: 'entryId', label: '报关单编号', value: '' },
      {
        type: 'select',
        name: 'checkStatus',
        label: '复核状态',
        value: '',
        valueList: [
          { id: '1', text: '新增' },
          { id: '2', text: '待复核' },
          { id: '3', text: '已复核' },
          { id: '4', text: '退审核' },
          { id: '5', text: '复核完成' },
          { id: '6', text: '生成清单' },
        ],
      },
    ],
    columns: [
      { minWidth: '140', prop: 'seqNo', label: '业务单据编号' },
      { minWidth: '140', prop: 'chkStatusNm', label: '单据状态' },
      { minWidth: '140', prop: 'purtuceNo', label: '手账册编号' },
      { minWidth: '140', prop: 'dclDate', label: '申请日期' },
      { minWidth: '140', prop: 'etpsInnerInvtNo', label: '清单编号' },
      { minWidth: '140', prop: 'invtDclTime', label: '清单申报日期' },
      { minWidth: '140', prop: 'entryId', label: '报关单编号' },
      { minWidth: '140', prop: 'dclTime', label: '报关单申报日期' },
    ],
  }
}
