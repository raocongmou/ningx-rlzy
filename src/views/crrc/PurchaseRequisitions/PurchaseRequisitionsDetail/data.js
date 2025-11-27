export default function (_this) {
  const data = {
    form: [],
    tableData: {
      columns: [
        { align: 'center', showOverflowTooltip: true, minWidth: '60', prop: 'gdsSeqno', label: '序号' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsSeqNo', label: '出库单行号' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'proNo', label: '项目号' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'purchaseNo', label: '销售订单号' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'purchaseGdsSeqNo', label: '销售订单行号' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsMnto', label: '企业原始料号' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdecd', label: '商品编码' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsNm', label: '商品名称' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'endprdGdsSpcfModelDesc', label: '规格型号' },
        {
          align: 'center',
          showOverflowTooltip: true,
          minWidth: '200',
          prop: 'normGdsSpcfModelDesc',
          label: '规范申报规格型号'
        },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'brand', label: '品牌' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'originCountry', label: '目的国' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsUnit', label: '企业计量单位' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsUnitNote', label: '企业单位描述' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsQty', label: '企业数量' },
        { align: 'center', showOverflowTooltip: true, minWidth: '140', prop: 'gdsQtyNote', label: '企业数量补充描述' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsPrice', label: '企业单价' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'decPrice', label: '报关单价' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsAmount', label: '企业总额' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsCurr', label: '企业币制' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'gdsCurrDate', label: '汇率日期' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'paymentType', label: '缴税方式' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'grossWet', label: '毛重' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'netWet', label: '净重' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'containerId', label: '箱号' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'volume', label: '总体积' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'wrapType', label: '包装种类' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'boxNum', label: '件数' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'inputFrom', label: '输入来源' },
        { align: 'center', showOverflowTooltip: true, minWidth: '100', prop: 'note', label: '备注' },
      ]
    },
  }
  return data
}
