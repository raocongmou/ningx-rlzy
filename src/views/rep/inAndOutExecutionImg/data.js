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
      name: 'putrecMtno',
      label: '备案料号',
      type: 'text'
    },
    {
      name: 'gdsMtno',
      label: '企业原始料号',
      type: 'text'
    }
  ],
  tableData: {
    columns: [
      {
        prop: 'decDocNo',
        label: '资料编号',
        width: 120
      },
      {
        prop: 'entryDclTime',
        label: '报关单申报日期',
        width: '140px'
      },
      {
        prop: 'entPoNo',
        label: '订单号',
      },
      {
        prop: 'overseasCode',
        label: '发票号'
      },
      {
        prop: 'bondInvtNo',
        label: '清单编号',
        width: '140px'
      },
      {
        prop: 'realSeqNo',
        label: '报关单号',
        width: '110px'
      },
      {
        prop: 'country',
        label: '原产国'
      },
      {
        prop: 'tradeAreaCodeNm',
        label: '贸易国',
        width: '110px'
      },
      {
        prop: 'putrecNo',
        label: '手(账)册编号',
        width: '110px'
      },
      {
        prop: 'contrNo',
        label: '合同号'
      },
      {
        prop: 'gdsMtno',
        label: '企业原始料号'
      },
      {
        prop: 'entQty',
        label: '企业单位数量'
      },
      {
        prop: 'entUnitNm',
        label: '企业单位'
      },
      {
        prop: 'gdsSeqno',
        label: '备案序号',
        align: 'center',
        width: '72px'
      },
      {
        prop: 'putrecMtno',
        label: '备案料号'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '100px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称'
      },
      {
        prop: 'gdsSpcfModelDesc',
        label: '规格型号',
        width: '100px',
        showOverflowTooltip: true
      },
      {
        prop: 'dclQty',
        label: '数量'
      },
      {
        prop: 'dclUnitcdNm',
        label: '申报单位'
      },
      {
        prop: 'dclUprcAmt',
        label: 'PO单价'
      },
      {
        prop: 'dclCurrNm',
        label: '币制'
      },
      {
        prop: 'dclTotalAmt',
        label: '关单金额'
      },
      {
        prop: 'decListItemNo',
        label: '报关单项号'
      },
      {
        prop: 'lvyrlfModeNm',
        label: '征免方式'
      },
      {
        prop: 'impexpPortNm',
        label: '进(出)境关别'
      },
      {
        prop: 'supvModeNm',
        label: '监管方式'
      }
    ]
  }
}

export default formData
