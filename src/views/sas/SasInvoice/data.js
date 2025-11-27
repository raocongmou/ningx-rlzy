export default function () {
  // const h = this.$createElement
  const disabled = function ({ currentRow }) {
    return !currentRow
  }
  const disabledEdit = function ({ currentRow }) {
    return !(currentRow && ['S', 'T'].includes(currentRow.chkStatus))
  }

  return {
    btnGroup: [
      // { key: 'refresh', label: '刷新', type: 'primary' },
      { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view', disabled },
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: disabledEdit },
      { key: 'DeleteById', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled: disabledEdit },
      { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
      { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download', loading: false },
      // { key: 'ViewReceipt', label: '查看回执', type: 'primary', icon: 'el-icon-view', disabled },
    ],
    form: [
      { type: 'text', name: 'seqNo', label: '业务单据编号', value: '' },
      { type: 'text', name: 'invNo', label: '发票编号', value: '' },
      { type: 'text', name: 'entryId', label: '报关单编号', value: '' },
      { type: 'text', name: 'contrNo', label: '合同号', value: '' },
      { type: 'text', name: 'buysName', label: '购方名称', value: '' },
      { type: 'daterange', name: 'invDate', groupName: ['invDateStart', 'invDateEnd'], label: '开票日期' },
    ],
    columns: [
      { minWidth: '140', prop: 'seqNo', label: '业务单据编号' },
      { minWidth: '140', prop: 'invNo', label: '发票编号' },
      { minWidth: '150', prop: 'entryId', label: '报关单编号' },
      { minWidth: '140', prop: 'contrNo', label: '合同号' },
      { minWidth: '140', prop: 'f1', label: '客户名称' },
      { minWidth: '140', prop: 'gName', label: '首条商品名称' },
      { minWidth: '140', prop: 'gModel', label: '首条商品规格型号' },
      { minWidth: '140', prop: 'chkStatusNm', label: '单据状态' },
      { minWidth: '140', prop: 'invDate', label: '开票日期' },
      { minWidth: '140', prop: 'invName', label: '开票人名称' },
    ],
  }
}
