const formData = {
  form: [
    {
      name: 'iEDate',
      groupName: ['iEDateStart', 'iEDateEnd'],
      label: '进出口日期',
      type: 'time2'
    },
    {
      name: 'putrecSeqno',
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
      type: 'remoteSelect'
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
        prop: 'putrecNo',
        label: '帐册编号',
        width: '120px'
      },
      {
        prop: 'bondInvtNo',
        label: '核注清单号码',
        width: '160px'
      },
      {
        prop: 'etpsInnerInvtNo',
        label: '企业内部编号',
        width: '160px'
      },
      {
        prop: 'supvModenm',
        label: '贸易方式',
        width: '120px'
      },
      {
        prop: 'impexpMarkcd',
        label: '进出标志',
        width: '120px'
      },
      {
        prop: 'invtDclTime',
        label: '申报日期',
        width: '160px'
      },
      {
        prop: 'endprdGdsMtno',
        label: '企业成品料号',
        width: '120px'
      },
      {
        prop: 'putrecSeqno',
        label: '企业成品序号',
        width: '140px'
      },
      {
        prop: 'endprdGdsNm',
        label: '企业成品名称',
        width: '110px'
      },
      {
        prop: 'dclUnitnm',
        label: '企业成品单位',
        width: '110px'
      },
      {
        prop: 'ucnsVerno',
        label: '成品BOM版本号',
        width: '110px'
      },
      {
        prop: 'dclQty',
        label: '企业数量',
        width: '140px'
      },
      {
        prop: 'mtpckGdsMtno',
        label: '企业料件料号',
        align: 'center',
        width: '72px'
      },
      {
        prop: 'mtpckSeqno',
        label: '料件归并后序号'
      },
      {
        prop: 'mtpckGdsNm',
        label: '企业料件名称',
        width: '100px'
      },
      {
        prop: 'dclUnitnm2',
        label: '企业料件单位'
      },
      {
        prop: 'netUseupQty',
        label: '料件净耗',
        width: '100px',
        showOverflowTooltip: true
      },
      {
        prop: 'ucnsQty',
        label: '料件单耗'
      },
      {
        prop: 'totalQty',
        label: '料件耗用总量',
        width: '140px'
      },
      {
        prop: 'tgblLossRate',
        label: '有形损耗率(%)',
        width: '140px'
      },
      {
        prop: 'intgbLossRate',
        label: '无形损耗率(%)',
        width: '140px'
      },
      {
        prop: 'wastage',
        label: '损耗量',
        width: '140px'
      },
      {
        prop: 'sumNetUseupQty',
        label: '净耗量',
        width: '140px'
      }
    ]
  }
}

export default formData
