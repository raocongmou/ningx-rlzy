// import { getDictionary } from '@/api/redis'
export default function (_this) {
  return {
    form: [
      {
        name: 'fBizNo', // 字段名
        label: '业务单号',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: '',
      },
      {
        name: 'fMaterialNum',
        label: '物质编码',
        type: 'text',
        value: '',
      },
      {
        name: 'fCustomsNum',
        label: '报关单号',
        type: 'text',
        value: '',
      }
    ],
    tableData: {
      columns: [
        {
          'prop': 'fbizNo',
          'label': '业务单编码',
          'minWidth': '110',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'abbrTrade',
          'label': '贸易类型',
          'minWidth': '80',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fcustomsNum',
          'label': '报关单号',
          'minWidth': '80',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fsupplierNum',
          'label': '供应商编码',
          'minWidth': '105',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fsupplierName',
          'label': '供应商名称',
          'minWidth': '100',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'farrivaldate',
          'label': '到货日期',
          'minWidth': '86',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'freportType',
          'label': '同步类型',
          'minWidth': '100',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fpurOrderNum',
          'label': '订单编号',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fseq',
          'label': '订单行号',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fmaterialNum',
          'label': '物质编码',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fmaterialName',
          'label': '商品名称',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fmodel',
          'label': '规格型号',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'funit',
          'label': '企业计量单位',
          'minWidth': '90',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'fqty',
          'label': '企业数量',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
      ],
    },
  }
}
