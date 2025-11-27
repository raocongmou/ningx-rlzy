export default function () {
  // const h = this.$createElement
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
      { key: 'ViewProcess', label: '查看复核过程', type: 'primary', disabled },
      { key: 'FillInfo', label: '补填进境日期', type: 'primary', disabled }
    ],
    form: [
      { type: 'text', name: 'ataNo', label: 'ATA单证册号', value: '' },
      { type: 'text', name: 'impVouchNo', label: '进境凭证号', value: '' },
      { type: 'text', name: 'holdName', label: '持证人姓名', value: '' },
      { type: 'text', name: 'assInst', label: '担保机构', value: '' },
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
          { id: '4', text: '退单' }
        ]
      }
    ],
    columns: [
      { minWidth: '140', prop: 'dataNo', label: '单据编号' },
      { minWidth: '140', prop: 'ataNo', label: 'ATA单证册号' },
      { minWidth: '140', prop: 'impVouchNo', label: '进境凭证号' },
      { minWidth: '140', prop: 'validUntil', label: '单证册有效期' },
      { minWidth: '140', prop: 'assInst', label: '担保机构' },
      { minWidth: '140', prop: 'holdName', label: '持证人姓名' },
      { minWidth: '140', prop: 'checkStatusName', label: '复核状态' },
      { minWidth: '140', prop: 'checkPerson', label: '复核人' },
      { minWidth: '140', prop: 'createTime', label: '录入日期' }
    ]
  }
}
