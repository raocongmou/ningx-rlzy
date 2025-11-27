import { dateFormat } from '@/utils'

const data = {
  form: [],
  tableData: {
    columns: [
      {
        prop: 'iEFlag',
        label: '进出口方向',
        minWidth: '110px'
      },
      {
        prop: 'decDate',
        label: '申报年份',
        minWidth: '110px',
        formatter (row, col, val) {
          return dateFormat(val, 'yyyy')
        }
      },
      {
        prop: 'masterCuscd',
        label: '申报地海关',
        minWidth: '110px'
      },
      {
        prop: 'codeTS',
        label: '商品编码',
        minWidth: '110px'
      },
      {
        prop: 'gName',
        label: '商品名称',
        minWidth: '110px'
      },
      {
        prop: 'tradeCountry',
        label: '原产国/目的国',
        minWidth: '110px'
      },
      {
        prop: 'ilowPrice',
        label: '最低单价',
        minWidth: '110px'
      },
      {
        prop: 'ihighPrice',
        label: '最高单价',
        minWidth: '110px'
      },
      {
        prop: 'averagePrice',
        label: '平均单价',
        minWidth: '110px'
      }
    ]
  }
}

export default data
