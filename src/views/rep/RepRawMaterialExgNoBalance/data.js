const formData = {
  form: [
    {
      name: 'iEDate',
      groupName: ['iEDateStart', 'iEDateEnd'],
      label: '进出口日期',
      type: 'time2'
    },
    {
      name: 'decDocNo',
      label: '资料编号',
      type: 'text'
    },
    {
      name: 'bondInvtNo',
      label: '清单编号',
      type: 'text'
    },
    {
      name: 'realSeqNo',
      label: '报关单号',
      type: 'text'
    },
    {
      name: 'entPoNo',
      label: '订单号',
      type: 'text'
    },
    {
      name: 'overseasCode',
      label: '发票号',
      type: 'text'
    },
    {
      name: 'tradeAreaCode',
      label: '贸易国',
      type: 'remoteSelect',
      dataSource: 'codCusCountryNew'
    },
    {
      name: 'gdsMtno',
      label: '商品料号',
      type: 'text'
    }
  ],
  tableData: {
    columns: [
      {
        prop: 'gdsMtno',
        label: '料件货号',
      },
      {
        prop: 'gdsSeqno',
        label: '账册序号',
      },
      {
        prop: 'gdecd',
        label: '商品编码',
      },
      {
        prop: 'gdsNm',
        label: '料件名称'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: 120
      },
      {
        prop: 'dclUnitnm',
        label: '成交单位'
      },
      {
        prop: 'firstQty',
        label: '上期结余|数量',
        width: 120
      },
      {
        prop: 'importQuantity',
        label: '本期进口|数量',
        width: 120
      },
      {
        prop: 'exgExpendQty',
        label: '本期消耗|数量',
        width: 120
      },
      {
        prop: 'otherDeductions',
        label: '其它扣数|数量',
        width: 120
      },
      {
        prop: 'residualQuantity',
        label: '实际剩余|数量',
        width: 120
      },
      {
        prop: '',
        label: '差异|数量',
        width: 120
      }
    ]
  }
}

export default formData
