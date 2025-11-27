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
        value: '',
        // 表单验证规则
      },
      {
        name: 'entryId',
        label: '报关单号',
        type: 'text',
        value: '',
      },
      {
        name: 'chkStatus',
        label: '单据状态',
        type: 'filterSelect',
        dictionary: 'CHK_STATUS_P',
        value: '',
      },
      {
        name: 'tradeMode',
        label: '监管方式',
        type: 'filterSelect',
        dataSource: 'codCusTrade',
        value: '',
      },
      {
        name: 'seqNo',
        label: '预录入编号',
        type: 'text',
        value: '',
      },
      {
        name: 'etpsPreentNo',
        label: '企业内部编号',
        type: 'text',
        value: '',
      },
      {
        name: 'iePort',
        label: '进出境关别',
        type: 'filterSelect',
        dataSource: 'codCusCustomsrel',
        value: '',
      },
      {
        name: 'dclTime',
        label: '申报日期',
        type: 'daterange',
        groupName: ['dclTimeStart', 'dclTimeEnd'],
        value: '',
      },
      {
        name: 'trafMode',
        label: '运输方式',
        type: 'filterSelect',
        dataSource: 'codCusTransf',
        value: '',
      },
      // -----------
      {
        name: 'customMaster',
        label: '申报地海关',
        type: 'filterSelect',
        dataSource: 'codCusCustomsfec',
        value: '',
      },
      {
        name: 'orderNo',
        label: '订单号',
        type: 'text',
        value: '',
      },
      {
        name: 'invoiceNumber',
        label: '发票号',
        type: 'text',
        value: '',
      },
    ],
    tableData: {
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'realSeqNo',
          'label': '统一编号',
          'minWidth': '170',
        },
        {
          'prop': 'seqNo',
          'label': '预录入号',
          'minWidth': '172',
        },
        {
          'prop': 'entryId',
          'minWidth': '170',
          'label': '报关单号',
        },
        {
          'prop': 'etpsPreentNo',
          'minWidth': '120',
          'label': '企业内部编号',
        },
        {
          'prop': 'orderNo',
          'minWidth': '120',
          'label': '订单号',
        },
        {
          'prop': 'invoiceNumber',
          'minWidth': '120',
          'label': '发票号',
        },
        {
          'prop': 'tradeCodeScc',
          'minWidth': '120',
          'label': '收货人代码',
        },
        {
          'prop': 'iePortName',
          'minWidth': '120',
          'label': '进境关别',
        },
        {
          'prop': 'chkStatusName',
          'align': 'center',
          'minWidth': '100',
          'label': '单据状态',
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
          'prop': 'reviewrFinalName',
          'minWidth': '120',
          'label': '当前复核人员',
        },
        {
          'prop': 'tradeModeName',
          'minWidth': '120',
          'label': '监管方式',
        },
        {
          'prop': 'iEdate',
          'minWidth': '100',
          'align': 'center',
          'label': '进出口日期',
        },
        {
          'prop': 'dclTime',
          'minWidth': '100',
          'align': 'center',
          'label': '申报日期',
        },
        {
          'prop': 'trafModeName',
          'minWidth': '100',
          'align': 'center',
          'label': '运输方式',
        },
        {
          'prop': 'licenseNo',
          'minWidth': '100',
          'align': 'center',
          'label': '许可证号码',
        }
      ],
    },
  }
}
