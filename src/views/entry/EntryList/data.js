export default function (_this) {
  const h = _this.$createElement
  /*
  const fNum = function (v, isF = 0) {
    return h('span', +isF === 1 ? { 'style': 'color: red' } : {}, v)
  }
  realSeqNo: '',
  entryId: '',
  docType: '',
  ieFlag: '',
  iePort: '',
  date: '',
  chkStatus: '',
  masterCuscd: '',
  dclTimeStart: '',
  dclTimeEnd: '',
  pageSize: 20,
  pageNumber: 1,
  */
  return {
    form: [
      {
        name: 'realSeqNo', // 字段名
        label: '统一编号',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: ''
        // 表单验证规则
      },
      {
        name: 'seqNo',
        label: '预录入号',
        type: 'text',
        value: ''
      },
      {
        name: 'etpsPreentNo',
        label: '业务单据编号',
        type: 'text',
        value: ''
      },
      {
        name: 'entryId',
        label: '报关单号',
        type: 'text',
        value: ''
      },
      {
        name: 'docType',
        label: '单据类型',
        type: 'select',
        value: 0,
        valueList: [
          {
            text: '报关单',
            id: 0
          },
          {
            text: '核注清单',
            id: 1
          }
        ]
      },
      {
        name: 'ieFlag',
        label: '进出口标志',
        type: _this.ieFlag ? 'hidden' : 'select',
        value: _this.ieFlag || '',
        valueList: [
          {
            text: '进口',
            id: 'I'
          },
          {
            text: '出口',
            id: 'E'
          }
        ]
      },
      // ------------------
      {
        name: 'manualNo',
        label: '备案号',
        type: 'text',
        value: ''
      },
      {
        name: 'contrNo',
        label: '合同协议号',
        type: 'text',
        value: ''
      },
      {
        name: 'iePort',
        label: '进出境关别',
        type: 'filterSelect',
        dataSource: 'codCusCustomsrel',
        value: ''
      },
      {
        name: 'dclTime',
        label: '申报日期',
        type: 'daterange',
        groupName: ['dclTimeStart', 'dclTimeEnd'],
        value: ''
      },
      {
        name: 'ieDate',
        label: '进出口日期',
        type: 'daterange',
        groupName: ['ieDateStart', 'ieDateEnd'],
        value: ''
      },
      // -----------
      {
        name: 'chkStatus',
        label: '报关状态',
        type: 'filterSelect',
        dictionary: 'CHK_STATUS_P',
        value: ''
      },
      {
        name: 'chkStatusType',
        label: '单据状态',
        type: 'filterSelect',
        dictionary: 'SAS_DOC_HEAD_CHK_STATUS_TYPE',
        value: ''
      },
      {
        name: 'customMaster',
        label: '申报地海关',
        type: 'filterSelect',
        dataSource: 'codCusCustomsfec',
        value: ''
      },
      {
        name: 'tradeMode',
        label: '监管方式',
        type: 'filterSelect',
        dataSource: 'codCusTrade',
        value: ''
      },
      {
        name: 'orderNo',
        label: '订单号',
        type: 'text',
        value: ''
      },
      {
        name: 'invoiceNumber',
        label: '发票号',
        type: 'text',
        value: ''
      },
      {
        name: 'proName',
        label: '项目名称',
        type: 'text',
        value: ''
      },
      {
        prop: 'firstGName',
        label: '首条物料名称',
        type: 'text',
        value: ''
      },
      {
        name: 'taxmark',
        label: '减免税标识',
        type: 'select',
        hidden: _this.ieFlag === 'E',
        value: '',
        valueList: [
          {
            text: '',
            id: ''
          },
          {
            text: '是',
            id: '是'
          }
        ]
      }
    ],
    tableData: {
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center'
        },
        {
          'prop': 'realSeqNo',
          'label': '统一编号',
          'minWidth': '170'
        },
        {
          'prop': 'seqNo',
          'label': '预录入号',
          'minWidth': '172'
        },
        {
          'prop': 'entryId',
          'minWidth': '170',
          'label': '报关单号'
        },
        {
          'prop': 'tradeCode',
          'minWidth': '140',
          'label': '收发货人代码'
        },
        {
          'prop': 'iePortName',
          'minWidth': '120',
          'label': '进出关别'
        },
        {
          'prop': 'chkStatusName',
          'align': 'center',
          'minWidth': '100',
          'label': '报关状态'
        },
        {
          'prop': 'chkStatusTypeNm',
          'align': 'center',
          'minWidth': '100',
          'label': '单据状态'
        },
        {
          'prop': 'reviewrStatus',
          'align': 'center',
          'minWidth': '100',
          'label': '复核状态',
          formatter (row, col, value, index) {
            const type = { '2': 'success', '3': 'danger', '1': '' }[value]
            return value ? h('el-tag', { props: { type } }, row.reviewrStatusNm) : ''
          }
        },
        {
          'prop': 'ieFlag',
          'minWidth': '100',
          'align': 'center',
          'formatter': (row, column, cellValue, index) => ({ 'I': '进口', 'E': '出口' }[cellValue] || ''),
          'label': '进出口标志'
        },
        {
          'prop': 'tradeModeName',
          'minWidth': '120',
          'label': '监管方式'
        },
        {
          'prop': 'iEdate',
          'minWidth': '100',
          'align': 'center',
          'label': '进出口日期'
        },
        {
          'prop': 'dclTime',
          'minWidth': '100',
          'align': 'center',
          'label': '申报日期'
        },
        {
          'prop': 'distinatePortName',
          'minWidth': '200',
          'label': '指运港'
        },
        {
          'prop': 'proName',
          'minWidth': '200',
          'label': '项目名称'
        },
        {
          'prop': 'firstGName',
          'minWidth': '200',
          'label': '首条物料名称'
        }
      ]
    }
  }
}
