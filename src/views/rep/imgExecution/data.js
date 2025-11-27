const data = {
  form: [
    {
      name: 'gdsMtno', // 字段名
      label: '手册账号',
      type: 'text' // 字段类型 [text, select, radio, hidden]
      // 表单验证规则
    },
    {
      name: 'gdsSeqnoT',
      label: '十位归并后序号',
      type: 'text'
    },
    {
      name: 'gdsSeqnoF',
      label: '四位归并后序号',
      type: 'text'
    },
    {
      name: 'gdecd',
      label: '商品编码',
      type: 'text'
    },
    {
      name: 'gdsNm',
      label: '商品名称',
      type: 'text'
    },
    {
      name: 'gdsSpcfModelDesc',
      label: '规格型号',
      type: 'text'
    },
    {
      name: 'dclCurrcd',
      label: '币制',
      type: 'remoteSelect',
      dataSource: 'codCusCurr'
    },
    {
      name: 'originCountry',
      label: '原产国（地区）',
      type: 'remoteSelect',
      dataSource: 'codCusCountry'
    },
    {
      name: 'dictDate',
      groupName: ['dictDateStart', 'dictDateEnd'],
      label: '归并关系时间',
      type: 'time2'
    }
  ],
  tableData: {
    columns: [
      {
        prop: 'gdsSeqno',
        label: '备案序号'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: 120
      },
      {
        prop: 'gdsNm',
        label: '商品名称'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '规格型号'
      },
      {
        prop: 'dclUnitnm',
        label: '申报单位'
      },
      {
        prop: 'lawfUnitnm',
        label: '法定单位'
      },
      {
        prop: 'secdLawfUnitnm',
        label: '法定第二单位'
      }
    ]
  },
  countTableData: {
    columns: [
      {
        prop: 'gdsSeqno',
        label: '备案序号',
        width: 70,
        align: 'center'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: 130,
        align: 'center'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: 110,
        align: 'center'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        width: 120,
        align: 'center',
        showOverflowTooltip: true
      },
      {
        prop: 'dclUnitnm',
        label: '申报单位',
        width: 80,
        align: 'center',
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '规格型号',
        width: 120,
        align: 'center',
        showOverflowTooltip: true
      },
      {
        prop: 'firstQty',
        label: '期初数量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'firstAmt',
        label: '期初金额',
        width: '120px'
      },
      {
        prop: 'impTotalQty',
        label: '进口总数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'impTotalAmt',
        label: '进口总金额',
        width: '120px'
      },
      {
        prop: 'directImpQty',
        label: '直接进口数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'directImpAmt',
        label: '直接进口金额',
        width: '120px'
      },
      {
        prop: 'transImpQty',
        label: '转厂进口数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'transImpAmt',
        label: '转厂进口金额',
        width: '120px'
      },
      {
        prop: 'cloutImpQty',
        label: '余料转入数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'cloutImpAmt',
        label: '余料转入金额',
        width: '120px'
      },
      {
        prop: 'replaceImpQty',
        label: '料件退换进口数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'replaceImpAmt',
        label: '料件退换进口金额',
        width: '120px'
      },
      {
        prop: 'insaleQty',
        label: '料件内销数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'insaleAmt',
        label: '料件内销金额',
        width: '120px'
      },
      {
        prop: 'backOutQty',
        label: '料件销毁数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'backOutAmt',
        label: '料件销毁金额',
        width: '120px'
      },
      {
        prop: 'followUpQty',
        label: '后续补税数量',
        width: '150px',
        htmlRender: true
      },
      {
        prop: 'followUpAmt',
        label: '后续补税金额',
        width: '150px'
      },
      {
        prop: 'leftoverInsaleQty',
        label: '边角料内销数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'leftoverInsaleAmt',
        label: '边角料内销金额',
        width: '120px'
      },
      {
        prop: 'bondInGoodsQty',
        label: '其它进口数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'bondInGoodsAmt',
        label: '其它进口金额',
        width: '120px'
      },
      {
        prop: 'returnOfMaterial',
        label: '料件复出数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'returnOfMaterialAmt',
        label: '料件复出金额',
        width: '120px'
      },
      {
        prop: 'cloutExpQty',
        label: '余料转出数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'cloutExpAmt',
        label: '余料转出金额',
        width: '120px'
      },
      {
        prop: 'replaceExpQty',
        label: '料件退换出口数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'replaceExpAmt',
        label: '料件退换出口金额',
        width: '120px'
      },
      {
        prop: 'leftoverReturn',
        label: '边角料复出数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'leftoverReturnAmt',
        label: '边角料复出金额',
        width: '120px'
      },
      {
        prop: 'otherQty',
        label: '其它数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'otherAmt',
        label: '其它金额',
        width: '120px'
      },
      {
        prop: 'stockControlQty',
        label: '库存调整数量(+)',
        align: 'center',
        width: '110px',
        htmlRender: true
      },
      {
        prop: 'stockControlAmt',
        label: '库存调整金额(+)',
        align: 'center',
        width: '110px'
      },
      {
        prop: 'stockControlQtySub',
        label: '库存调整数量(-)',
        align: 'center',
        width: '110px',
        htmlRender: true
      },
      {
        prop: 'stockControlAmtSub',
        label: '库存调整金额(-)',
        align: 'center',
        width: '110px'
      },
      {
        prop: 'leftoverOutQty',
        label: '边角料销毁',
        align: 'center',
        width: '110px',
        htmlRender: true
      },
      {
        prop: 'leftoverOutAmt',
        label: '边角料销毁金额',
        align: 'center',
        width: '110px'
      },
      {
        prop: 'exgExpendQty',
        label: '成品耗用数量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'exgExpendAmt',
        label: '成品耗用金额',
        width: '120px'
      },
      {
        prop: 'wastage',
        label: '损耗量',
        width: '120px',
        htmlRender: true
      },
      {
        prop: 'wastageAmt',
        label: '损耗金额',
        width: '120px'
      },
      {
        prop: 'cloutQty',
        label: '余料数量',
        width: '120px',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'cloutAmt',
        label: '余料金额',
        width: '120px'
      },
      {
        prop: 'canImpQty',
        label: '可进口数',
        width: '120px'
      },
      {
        prop: 'averageNetWeight',
        label: '平均净重',
        width: '120px'
      }
    ]
  },
  detailTableData: {
    columns: [
      {
        prop: 'bondInvtNo',
        label: '清单编号'
      },
      {
        prop: 'entrySeqNo',
        label: '报关单统一编号'
      },
      {
        prop: 'entryNo',
        label: '对应报关单编号'
      },
      {
        prop: 'invtDclTime',
        label: '申报日期'
      },
      {
        prop: 'supvModecdName',
        label: '监管方式'
      },
      {
        prop: 'duMark',
        label: '核扣方式'
      },
      {
        prop: 'qty',
        label: '数量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      }
    ]
  },
  cloutTableData: {
    columns: [
      {
        prop: 'gdsSeqno',
        label: '成品序号'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号'
      },
      {
        prop: 'gdsNm',
        label: '商品名称'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '规格型号'
      },
      {
        prop: 'dclUnitnm',
        label: '申报单位'
      },
      {
        prop: 'bondInvtNo',
        label: '清单编号'
      },
      {
        prop: 'entrySeqNo',
        label: '报关单统一编号'
      },
      {
        prop: 'entryNo',
        label: '对应报关单编号'
      },
      {
        prop: 'ucnsVerno',
        label: '版本号'
      },
      {
        prop: 'invtDclTime',
        label: '申报日期'
      },
      {
        prop: 'supvModecdName',
        label: '监管方式'
      },
      {
        prop: 'duMark',
        label: '核扣方式'
      },
      {
        prop: 'netUseupQty',
        label: '备案净耗',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'tgblLossRate',
        label: '备案有形损耗%',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'intgbLossRate',
        label: '备案无形损耗%',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'bondMtpckPrpr',
        label: '保税料件比例%',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'exportQty',
        label: '出口数量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'netConsumption',
        label: '净耗量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'wastageQty',
        label: '损耗量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'totalConsumption',
        label: '总耗用量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      }
    ]
  }
}

export default data
