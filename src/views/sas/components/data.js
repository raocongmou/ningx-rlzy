import { getFormatter } from '@/directives/x-formatter/formatters'

const numberFormatter = function (row, column, cellValue) {
  return getFormatter('number')(cellValue)
}

const data = {
  columns: [
    {
      prop: 'itemNo',
      label: '项号',
      width: '60px',
      align: 'center'
    },
    {
      prop: 'gdsMtno',
      label: '物资编码',
      width: '96px',
      align: 'center'
    },
    {
      prop: 'entPoNo',
      label: '订单编号',
      width: '96px',
      align: 'center'
    },
    {
      prop: 'overseasCode',
      label: '发票号',
      width: '96px',
      align: 'center'
    },
    {
      prop: 'gdsNm',
      label: '商品名称',
      width: '160px',
      showOverflowTooltip: true
    },
    {
      prop: 'gdsSpcfModelDesc',
      label: '规格型号',
      width: '160px',
      showOverflowTooltip: true
    },
    {
      prop: 'gdecd',
      label: '商品编码',
      width: '100px'
    },
    {
      prop: 'dclQty',
      label: '申报数量',
      formatter: numberFormatter
    },
    {
      prop: 'dclEntryUprcAmt',
      label: '申报单价',
      formatter: numberFormatter
    },
    {
      prop: 'dclEntryTotalAmt',
      label: '申报总价',
      formatter: numberFormatter
    },
    {
      prop: 'dclUnitNm',
      label: '申报计量单位',
      width: '120px'
    },
    {
      prop: 'dclCurrNm',
      label: '申报币制',
      width: '100px'
    },
    {
      prop: 'entQty',
      label: '企业单位数量',
      width: '120px',
      formatter: numberFormatter
    },
    {
      prop: 'dclUprcAmt',
      label: '企业单价',
      formatter: numberFormatter
    },
    {
      prop: 'dclTotalAmt',
      label: '企业总价',
      formatter: numberFormatter
    },
    {
      prop: 'originCountryNm',
      label: '原产国',
      width: '96px'
    },
    {
      prop: 'gdsSeqno',
      label: '备案序号',
      width: '80px',
      align: 'center'
    },
    {
      prop: 'ucnsVerno',
      label: '单耗版本号',
      width: '96px'
    },
    {
      prop: 'lvyrlfModeNm',
      label: '征免方式',
      width: '80px'
    },
    {
      prop: 'wrapTypeNm',
      label: '包装种类',
      width: '120px',
      showOverflowTooltip: true
    },
    {
      prop: 'marks',
      label: '唛头',
      width: '96px'
    },
    {
      prop: 'beginBoxNo',
      label: '起始箱号'
    },
    // {
    //   prop: 'endBoxNo',
    //   label: '结束箱号'
    // },
    {
      prop: 'boxNum',
      label: '箱数'
    },
    {
      prop: 'perBoxQty',
      label: '每箱数量'
    },
    {
      prop: 'perGrossWt',
      label: '每箱毛重'
    },
    {
      prop: 'grossWt',
      label: '毛重'
    },
    {
      prop: 'perNetWt',
      label: '每箱净重'
    },
    {
      prop: 'netWt',
      label: '净重'
    },
    {
      prop: 'lawfQty',
      label: '法定数量',
      width: '96px'
    },
    {
      prop: 'lawfUnitNm',
      label: '法定计量单位',
      width: '96px'
    },
    {
      prop: 'secdLawfQty',
      label: '第二法定数量',
      width: '96px'
    },
    {
      prop: 'secdLawfUnitNm',
      label: '第二法定计量单位',
      width: '120px'
    },
    {
      prop: 'destinationCountryNm',
      label: '最终目的国',
      width: '96px'
    },
    {
      prop: 'useCd',
      label: '用途',
      width: '80px'
    },
    {
      prop: 'decNum',
      label: '报关单份数',
      width: '86px',
      align: 'center'
    },
    {
      prop: 'decListItemNo',
      label: '报关单序号',
      width: '86px'
    }
  ],
  columnsEntryTable: [
    {
      prop: 'orgFlagNm',
      label: '归并方式'
    },
    {
      prop: 'etpsInnerInvtNo',
      label: '清单企业内部编号',
      width: '120px'
    },
    {
      prop: 'invSeqNoReal',
      label: '清单统一编号',
      width: '180px'
    },
    {
      prop: 'entryId',
      label: '海关编号',
      width: '120px'
    },
    {
      prop: 'realSeqNo',
      label: '报关单统一编号',
      width: '140px'
    },
    {
      prop: 'packNo',
      label: '件数'
    },
    {
      prop: 'netWt',
      label: '净重'
    },
    {
      prop: 'grossWt',
      label: '毛重'
    }
  ],
  ckColumns: [
    {
      prop: 'gdsMtno',
      label: '原始料号',
      width: '80px',
      align: 'center'
    },
    {
      prop: 'putrecMtno',
      label: '备案料号'
    },
    {
      prop: 'gdsSeqno',
      label: '备案序号'
    },
    {
      prop: 'ucnsVerno',
      label: '单耗版本号',
      width: '96px'
    },
    {
      prop: 'dclUnitNm',
      label: '申报计量单位',
      width: '100px'
    },
    {
      prop: 'dclQty',
      label: '申报数量'
    },
    {
      prop: 'lawfUnitNm',
      label: '法定单位',
      width: '96px'
    },
    {
      prop: 'lawfQty',
      label: '法定单位数量',
      width: '96px'
    },
    {
      prop: 'secdLawfUnitNm',
      label: '法定第二单位',
      width: '96px'
    },
    {
      prop: 'secdLawfQty',
      label: '法定第二数量',
      width: '96px'
    },
    {
      prop: 'dclUprcAmt',
      label: '申报单价'
    },
    {
      prop: 'dclTotalAmt',
      label: '申报总金额',
      width: '100px'
    },
    {
      prop: 'dclCurrNm',
      label: '申报币制',
      width: '100px'
    },
    {
      prop: 'grossWt',
      label: '毛重'
    },
    {
      prop: 'netWt',
      label: '净重'
    },
    {
      prop: 'originCountryNm',
      label: '原产国',
      width: '96px'
    },
    {
      prop: 'destinationCountryNm',
      label: '最终目的国',
      width: '96px'
    }
  ],
  columnsEntry: [
    {
      prop: 'dclCurrcd',
      label: '报关单合并方式',
      width: '112px'
    },
    {
      prop: 'etpsInnerInvtNo',
      label: '核注清单内部编号',
      width: '128px'
    },
    {
      prop: 'bondInvtNo',
      label: '清单编号'
    },
    {
      prop: 'preEntryId',
      label: '预录入编号',
      width: '112px'
    },
    {
      prop: 'entryId',
      label: '海关编号',
      width: '150px'
    },
    {
      prop: 'realSeqNo',
      label: '统一编号',
      width: '128px'
    },
    {
      prop: 'feeCurrNm',
      label: '运费币制'
    },
    {
      prop: 'feeRate',
      label: '运费/率'
    },
    {
      prop: 'feeMark',
      label: '运费方式'
    },
    {
      prop: 'insurCurrNm',
      label: '保险费币制',
      width: '96px'
    },
    {
      prop: 'insurRate',
      label: '保险费/率'
    },
    {
      prop: 'insurMark',
      label: '保险费方式',
      width: '96px'
    },
    {
      prop: 'otherCurrNm',
      label: '杂费币制'
    },
    {
      prop: 'otherRate',
      label: '杂费/率'
    },
    {
      prop: 'otherMarkNm',
      label: '杂费方式'
    },
    {
      prop: 'packNo',
      label: '件数'
    },
    {
      prop: 'grossWt',
      label: '毛重(KG)'
    },
    {
      prop: 'netWt',
      label: '净重(KG)'
    }
  ],
  packageListForm: [
    {
      name: 'gdsMtno',
      label: '物资编码',
      type: 'text',
    },
    {
      name: 'gdsNm',
      label: '商品名称',
      type: 'text',
    }
  ],
  // 核注清单表体
  columnsCheck: [
    {
      prop: 'putrecSeqno',
      label: '备案序号'
    },
    {
      prop: 'decListItemNo',
      label: '报关单商品序号',
      width: '128px'
    },
    {
      prop: 'gdsMtno',
      label: '商品料号'
    },
    {
      prop: 'gdecd',
      label: '商品编码'
    },
    {
      prop: 'gdsNm',
      label: '商品名称'
    },
    {
      prop: 'gdsSpcfModelDesc',
      label: '规格型号'
    },
    {
      prop: 'dclUnitNm',
      label: '申报计量单位',
      width: '112px'
    },
    {
      prop: 'dclQty',
      label: '申报数量'
    },
    {
      prop: 'lawfUnitNm',
      label: '法定计量单位',
      width: '112px'
    },
    {
      prop: 'lawfQty',
      label: '法定数量'
    },
    {
      prop: 'secdLawfQty',
      label: '第二数量'
    },
    {
      prop: 'grossWt',
      label: '毛重'
    },
    {
      prop: 'netWt',
      label: '净重'
    },
    {
      prop: 'dclUprcAmt',
      label: '申报单价'
    },
    {
      prop: 'dclTotalAmt',
      label: '申报总价'
    },
    {
      prop: 'dclCurrNm',
      label: '申报币制'
    },
    {
      prop: 'natNm',
      label: '原产国/最终目的国',
      width: '128px'
    }
  ],
  columnsEntryBody: [
    {
      prop: 'itemNo',
      label: '项号'
    },
    {
      prop: 'gNo',
      label: '备案序号'
    },
    {
      prop: 'ciqNm',
      label: '检验检疫名称',
      width: '112px'
    },
    {
      prop: 'gdsNm',
      label: '商品名称',
      width: '120px'
    },
    {
      prop: 'gdsSpcfModelDesc',
      label: '规格型号'
    },
    {
      prop: 'dclCurrNm',
      label: '币制'
    },
    {
      prop: 'qty',
      label: '成交数量'
    },
    {
      prop: 'dclUnitNm',
      label: '成交计量单位',
      width: '112px'
    },
    {
      prop: 'declPrice',
      label: '单价'
    },
    {
      prop: 'declTotal',
      label: '总价'
    },
    {
      prop: 'qty1',
      label: '法定第一数量',
      width: '112px'
    },
    {
      prop: 'lawfUnitNm',
      label: '法定第一单位',
      width: '112px'
    },
    {
      prop: 'qty2',
      label: '法定第二数量',
      width: '112px'
    },
    {
      prop: 'secdLawfUnitNm',
      label: '法定第二单位',
      width: '112px'
    },
    {
      prop: 'exgVersion',
      label: '加工成品单耗版本号',
      width: '144px'
    },
    {
      prop: 'originCountryNm',
      label: '原产国（地区）',
      width: '112px'
    },
    {
      prop: 'destinationCountry',
      label: '最终目的国',
      width: '96px'
    },
    {
      prop: 'origPlaceCode',
      label: '原产地区代码',
      width: '96px'
    },
    {
      prop: 'districtNm',
      label: '境内目的地',
      width: '112px'
    },
    {
      prop: 'destCode',
      label: '目的地代码',
      width: '96px'
    },
    {
      prop: 'dclCurrcd',
      label: '征免性质'
    },
    {
      prop: 'entPoNo',
      label: '订单编号'
    }
  ],
  columnsPacking: [
    {
      prop: 'cartonNo',
      label: '卡板号'
    },
    {
      prop: 'beginBoxNo',
      label: '起始箱号'
    },
    {
      prop: 'endBoxNo',
      label: '结束箱号'
    },
    {
      prop: 'boxNum',
      label: '箱数'
    },
    {
      prop: 'gdsSeqno',
      label: '备案序号'
    },
    {
      prop: 'gdsNm',
      label: '商品名称'
    },
    {
      prop: 'gdsSpcfModelDesc',
      label: '规格型号'
    },
    {
      prop: 'gdecd',
      label: '商品编码'
    },
    {
      prop: 'dclCurrNm',
      label: '币制'
    },
    {
      prop: 'destinationCountryNm',
      label: '原产国'
    },
    {
      prop: 'perBoxQty',
      label: '每箱数量'
    },
    {
      prop: 'dclUnitcd',
      label: '单位'
    },
    {
      prop: 'lawfQty',
      label: '法定第一数量',
      width: '112px'
    },
    {
      prop: 'lawfUnitNm',
      label: '法定第一单位',
      width: '112px'
    },
    {
      prop: 'secdLawfQty',
      label: '法定第二数量',
      width: '112px'
    },
    {
      prop: 'secdLawfUnitNm',
      label: '法定第二单位',
      width: '112px'
    },
    {
      prop: 'perNetWt',
      label: '每箱净重'
    },
    {
      prop: 'netWt',
      label: '净重'
    },
    {
      prop: 'perGrossWt',
      label: '每箱毛重'
    },
    {
      prop: 'grossWt',
      label: '毛重'
    },
    {
      prop: 'lvyrlfModeNm',
      label: '征免方式'
    },
    {
      prop: 'wrapTypeNm',
      label: '包装种类'
    }
  ],
  ocrColumns: [
    {
      prop: 'acmpFormSeqno',
      label: '单证序号',
      width: '80px'
    },
    {
      prop: 'blsType',
      label: '单证类别',
      formatter (row, column, cellValue, index) {
        return { '6': '进口资料', '7': '出口资料' }[cellValue]
      }
    },
    {
      prop: 'edocCodeNm',
      label: '单据类型'
    },
    {
      prop: 'ecoCertNo',
      label: '单证编号',
      width: '120px'
    },
    {
      prop: 'poNo',
      label: '对应订单编号',
      width: '120px'
    },
    {
      prop: 'decType',
      label: '可申报类别',
      formatter (row, column, cellValue, index) {
        return { '1': '是', '0': '否' }[cellValue]
      },
      width: '90px'
    },
    {
      prop: 'acmpFormFileNm',
      label: '单证名称',
      width: '300px'
    },
    {
      prop: 'rmk',
      label: '备注',
      width: '150px'
    }
  ]
}
export default data
