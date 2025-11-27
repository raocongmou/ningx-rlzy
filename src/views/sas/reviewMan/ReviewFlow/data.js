import { loadDataDictionary } from '@/api/redis'

const dataDictionary = {
  reviewrType: [],
  reviewrStatus: []
}
loadDataDictionary({
  reviewrType: 'REVIEW_SETTING_TYPE',
  reviewrStatus: 'REVIEW_STATUS'
}).then(data => {
  dataDictionary.reviewrType.push(...(data.reviewrType || []))
  dataDictionary.reviewrStatus.push(...(data.reviewrStatus || []))
})

const data = function (_this) {
  const h = _this.$createElement
  return {
    form: [
      {
        name: 'billNo', // 字段名
        label: '业务单据编号',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: '',
      },
      {
        name: 'reviewrType', // 字段名
        label: '复核类型',
        type: 'filterSelect', // 字段类型 [text, select, radio, hidden]
        value: '',
        // dictionary: 'REVIEW_SETTING_TYPE',
        valueList: dataDictionary.reviewrType
      },
      {
        name: 'reviewrName',
        label: '当前复核者名称',
        type: 'text',
        value: ''
      },
      {
        name: 'decName',
        label: '申请人员名称',
        type: 'text',
        value: ''
      },
      {
        name: 'decDate',
        groupName: ['decDateStart', 'decDateEnd'],
        label: '单证日期',
        type: 'daterange',
        value: ''
      },
      {
        name: 'reviewrStatus',
        label: '复核状态',
        type: 'filterSelect',
        value: '',
        // dictionary: 'REVIEW_STATUS',
        valueList: dataDictionary.reviewrStatus
      }
    ],
    tableData: {
      columns: [
        { type: 'index', label: '序号', width: '50', align: 'center' },
        { prop: 'reviewrTypeNm', label: '复核类型', align: 'center', minWidth: '120' },
        // {
        //   prop: 'isNode',
        //   label: '节点',
        //   align: 'center',
        //   minWidth: '120',
        //   formatter (row, column, cellValue, index) {
        //     return { '1': '是', '0': '否' }[cellValue]
        //   }
        // },
        { prop: 'billNo', label: '业务单编号', align: 'center', minWidth: '160' },
        { prop: 'decDate', label: '单证日期', align: 'center', minWidth: '140', sortable: true },
        { prop: 'createTime', label: '创建日期', align: 'center', minWidth: '140', sortable: true },
        { prop: 'decName', label: '制单人名称', align: 'center', minWidth: '120' },
        { prop: 'reviewrName', label: '复核者名称', align: 'center', minWidth: '120' },
        {
          prop: 'reviewrStatus',
          label: '复核状态',
          align: 'center',
          minWidth: '120',
          sortable: true,
          formatter (row, col, value, index) {
            const type = { '2': 'success', '3': 'danger', '1': '' }[value]
            return value ? h('el-tag', { props: { type } }, row.reviewrStatusNm) : ''
          }
        },
        { prop: 'reviewrNote', label: '复核信息', align: 'center', minWidth: '180', showOverflowTooltip: true },
        {
          prop: 'reviewrFinalStatus',
          label: '最终复核状态',
          align: 'center',
          minWidth: '120',
          formatter (row, col, value, index) {
            const type = { '2': 'success', '3': 'danger', '1': '' }[value]
            return value ? h('el-tag', { props: { type } }, row.reviewrStatusNm) : ''
          }
        }
      ]
    }
  }
}

export default data
