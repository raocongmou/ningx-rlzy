import localDataSource from '@/views/zcAta/localDataSource'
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
      { key: 'FillInfo', label: '补填后续信息', type: 'primary', disabled }
    ],
    form: [
      { type: 'text', name: 'appDepart', label: '申请单位', value: '' },
      { type: 'text', name: 'appReason', label: '申请事由', value: '' },
      { type: 'select', name: 'appCont', label: '申请内容', value: '', valueList: localDataSource.appCont },
      { type: 'text', name: 'appLimit', label: '期限（个月）', value: '' },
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
      { minWidth: '120', prop: 'appDepart', label: '申请单位' },
      { minWidth: '120', prop: 'appReason', label: '申请事由' },
      { minWidth: '120', prop: 'appCont', label: '申请内容' },
      { minWidth: '120', prop: 'appLimit', label: '期限（个月）' },
      { minWidth: '120', prop: 'checkStatusName', label: '复核状态' },
      { minWidth: '120', prop: 'checkPerson', label: '复核人' },
      { minWidth: '140', prop: 'createTime', label: '录入日期' }
    ]
  }
}
