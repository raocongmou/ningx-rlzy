// import { getDictionary } from '@/api/redis'
// import { dateFormat } from '@/utils'

const exceptionH = function (h, val) {
  return h('span', { style: { color: 'red' } }, val)
}

export default function (_this) {
  const h = _this.$createElement
  return {
    form: [
      {
        name: 'entryId', // 字段名
        label: '海关编号',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: ''
      },
      {
        name: 'dclTime',
        label: '申报日期',
        type: 'daterange',
        groupName: ['dclTimeBegin', 'dclTimeEnd'],
        value: ['', '']
      }
    ],
    tableData: {
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '45',
          'align': 'center'
        },
        {
          'prop': 'etpsPreentNo',
          'label': '企业内部编号',
          'minWidth': '100',
          'showOverflowTooltip': true
        },
        {
          'prop': 'entryId',
          'label': '海关编号',
          'minWidth': '100',
          'showOverflowTooltip': true
        },
        {
          'prop': 'entryIdCus',
          'label': '匹配海关编号',
          'minWidth': '100',
          'showOverflowTooltip': true
        },
        {
          'prop': 'contrNo',
          'label': '合同协议号',
          'minWidth': '100',
          'showOverflowTooltip': true
        },
        {
          'prop': 'tradeModeNm',
          'label': '监管方式',
          'minWidth': '100',
          'showOverflowTooltip': true
        },
        {
          'prop': 'wrapTypeNm',
          'label': '包装种类',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row.wrapTypeFlag + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'packNo',
          'label': '件数',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'grossWet',
          'label': '毛重',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'netWt',
          'label': '净重',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'dtCount',
          'label': '表体总条数',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'gqty',
          'label': '总数量',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'firstQty',
          'label': '法一总数量',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'secondQty',
          'label': '法二总数量',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'declTotal',
          'label': '总金额',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'tradeCurrNm',
          'label': '币制',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'countryNm',
          'label': '原产国(地区)/目的国(地区）',
          'minWidth': '100',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return row[col + 'Flag'] + '' === '0' ? exceptionH(h, val) : val
          }
        },
        {
          'prop': 'exceptionDesc',
          'label': '异常说明',
          'minWidth': '100',
          'showOverflowTooltip': true
        }
      ]
    }
  }
}
