const data = {
  form: [
    {
      name: 'emsNo', // 字段名
      label: '账册编号',
      type: 'text', // 字段类型 [text, select, remoteSelect, radio, hidden]
    }
  ],
  // 核注清单表头信息
  tableData: {
    columns: [
      {
        prop: 'seqNo',
        label: '预录入统一编号',
        width: ''
      },
      {
        prop: 'bondInvtNo',
        label: '核注清单编号',
        width: ''
      },
      {
        prop: 'etpsInnerInvtNo',
        label: '企业内部编号',
        width: ''
      },
      {
        prop: 'invtDclTime',
        label: '清单申报日期',
        width: ''
      },
      {
        prop: 'supvModecdName',
        label: '监管方式',
        width: ''
      },
      {
        prop: 'mtpckEndprdMarkcd',
        label: '料件、成品标志',
        width: '',
        formatter (row, column, cellValue, index) {
          return { 'I': '料件', 'E': '成品' }[cellValue]
        }
      },
    ]
  },
  tableDataDetail: {
    columns: [
      {
        type: 'index',
        label: '序号',
        width: '48px'
      },
      {
        prop: 'putrecSeqno',
        label: '备案序号',
        width: '110px'
      },
      {
        prop: 'entryGdsSeqno',
        label: '报关单商品序号',
        width: '110px'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: '110px'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '110px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        width: '110px'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '规格型号',
        width: '110px'
      },
      {
        prop: 'dclUnitnm',
        label: '申报计量单位',
        width: '110px'
      },
      {
        prop: 'dclQty',
        label: '申报数量',
        width: '110px'
      },
      {
        prop: 'lawfUnitnm',
        label: '法定计量单位',
        width: '110px'
      },
      {
        prop: 'lawfQty',
        label: '法定数量',
        width: '110px'
      },
      {
        prop: 'secdLawfUnitnm',
        label: '第二计量单位',
        width: '110px'
      },
      {
        prop: 'secdLawfQty',
        label: '第二数量',
        width: '110px'
      },
      {
        prop: 'grossWt',
        label: '毛重',
        width: '110px'
      },
      {
        prop: 'netWt',
        label: '净重',
        width: '110px'
      },
      {
        prop: 'dclUprcAmt',
        label: '申报单价',
        width: '110px'
      },
      {
        prop: 'dclTotalAmt',
        label: '申报总价',
        width: '110px'
      },
      {
        prop: 'dclCurrnm',
        label: '申报币制',
        width: '110px'
      },
      {
        prop: 'natnm',
        label: '原产国/最终目的国',
        width: '140px'
      },
    ]
  },
  // 单损耗列表②
  tableDataPaneSecond: {
    columns: [
      {
        prop: 'endprdSeqno',
        label: '成品序号',
        width: '110px'
      },
      {
        prop: 'endprdGdsMtno',
        label: '成品料号',
        width: '110px'
      },
      {
        prop: 'endprdGdecd',
        label: '成品编码',
        width: '110px'
      },
      {
        prop: 'endprdGdsNm',
        label: '成品名称',
        width: '110px'
      },
      {
        prop: 'mtpckSeqno',
        label: '料件序号',
        width: '110px'
      },
      {
        prop: 'mtpckGdsMtno',
        label: '料件料号',
        width: '110px'
      },
      {
        prop: 'mtpckGdecd',
        label: '料件编码',
        width: '110px'
      },
      {
        prop: 'mtpckGdsNm',
        label: '料件名称',
        width: '110px'
      },
      {
        prop: 'ucnsVerno',
        label: '单耗版本号',
        width: '110px'
      },
      {
        prop: 'netUseupQty',
        label: '净耗',
        width: '110px'
      },
      {
        prop: 'tgblLossRate',
        label: '有形损耗',
        width: '110px'
      },
      {
        prop: 'intgbLossRate',
        label: '无形损耗',
        width: '110px'
      },
      {
        prop: 'bondMtpckPrpr',
        label: '保税料件比例',
        width: '110px'
      },
      {
        prop: 'createTime',
        label: '导入日期',
        width: '140px'
      },
    ]
  },
  // 预出口数列表③
  tableDataPaneThird: {
    columns: [
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: '110px'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '110px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        minWidth: '110px'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: '110px'
      },
      {
        prop: 'impexpMarkcdName',
        label: '料件/成品标志',
        width: '110px'
      },
      {
        prop: 'ucnsVerno',
        label: '单耗版本号',
        width: '110px'
      },
      {
        prop: 'supvModecdName',
        label: '监管方式',
        width: '110px'
      },
      {
        prop: 'qty',
        label: '预出口数',
        width: '110px'
      },
      {
        prop: 'iEDate',
        label: '预出口日期',
        width: '140px'
      },
    ]
  },
  // 试算平衡列表④
  tableDataPaneFourth: {
    columns: [
      {
        prop: 'gdsMtno',
        label: '料号',
        width: '110px'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '110px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        width: ''
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: '110px'
      },
      {
        prop: 'inQty',
        label: '进口数',
        width: '110px'
      },
      {
        prop: 'useQty',
        label: '耗用数',
        width: '110px',
        formatter (row, column, cellValue, index) {
          return cellValue && Number(cellValue).toFixed(5)
        }
      },
      {
        prop: 'differenceQty',
        label: '差异数',
        width: '110px',
        formatter (row, column, cellValue, index) {
          return cellValue && Number(cellValue).toFixed(5)
        }
      },
    ]
  },
  // 试算平衡列表④--详情
  tableDataPaneFourthDetail: {
    columns: [
      {
        prop: 'endprdSeqno',
        label: '成品序号',
        width: '110px'
      },
      {
        prop: 'endprdGdsMtno',
        label: '成品料号',
        width: '110px'
      },
      {
        prop: 'endprdGdsNm',
        label: '成品名称',
        minWidth: '110px'
      },
      {
        prop: 'ucnsVerno',
        label: '单耗版本号',
        width: '110px'
      },
      {
        prop: 'netUseupQty',
        label: '净耗',
        width: '110px'
      },
      {
        prop: 'tgblLossRate',
        label: '有形损耗',
        width: '110px',
        formatter (row, column, cellValue, index) {
          return cellValue && Number(cellValue).toFixed(5)
        }
      },
      {
        prop: 'intgbLossRate',
        label: '无形损耗',
        width: '110px',
        formatter (row, column, cellValue, index) {
          return cellValue && Number(cellValue).toFixed(5)
        }
      },
    ]
  }
}

export default data
