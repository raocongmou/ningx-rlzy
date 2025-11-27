import localDataSource, { idToTextFormatter } from '@/views/zcAta/localDataSource'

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
      { key: 'Copy', label: '复制', type: 'primary', icon: 'el-icon-copy', disabled },
      { key: 'Review', label: '提转复核', type: 'primary', disabled },
      { key: 'ViewProcess', label: '查看复核过程', type: 'primary', disabled },
      { key: 'Export', label: '导出上传货单', type: 'primary', disabled },
      { key: 'FillInfo', label: '补填单证册号', type: 'primary', disabled }
    ],
    form: [
      { type: 'text', name: 'appName', label: '申请人名称', value: '' },
      { type: 'select', name: 'gdsUse', label: '货物用途', value: '', valueList: localDataSource.gdsUse },
      { type: 'select', name: 'transMode', label: '运输方式', value: '', valueList: localDataSource.transMode },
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
      { minWidth: '140', prop: 'appName', label: '申请人名称' },
      { minWidth: '140', prop: 'gdsUse', label: '货物用途', formatter: idToTextFormatter('gdsUse') },
      { minWidth: '140', prop: 'transMode', label: '运输方式', formatter: idToTextFormatter('transMode') },
      { minWidth: '80', prop: 'checkStatus', label: '复核状态', formatter: idToTextFormatter('checkStatus') },
      { minWidth: '80', prop: 'checkPerson', label: '复核人' },
      { minWidth: '140', prop: 'createTime', label: '录入日期' }
    ]
  }
}
