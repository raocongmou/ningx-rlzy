export default function () {
  const data = {
    form: [
      {
        name: 'putrecNo',
        label: '账册编号',
        type: 'filterSelect',
      },
      {
        name: 'decDocNo',
        label: '业务编号',
        type: 'filterSelect',
      },
      {
        name: 'supvModecd',
        label: '监管方式',
        type: 'filterSelect',
      },
      {
        name: 'overseasCEname',
        label: '境外发货人',
        type: 'text',
      },
      {
        name: 'checkType',
        label: '复核状态',
        type: 'filterSelect',
        dictionary: 'REVIEW_STATUS'
      },
      {
        name: 'decTime',
        groupName: ['decTimeStart', 'decTimeEnd'],
        label: '录入日期',
        type: 'daterange'
      }
    ],
    gtForm: [
      {
        name: 'decDocNo',
        label: '业务编号',
        type: 'filterSelect',
      },
      {
        name: 'overseasCEname',
        label: '境外发货人',
        type: 'text',
      },
      {
        name: 'chkStatus',
        label: '单据状态',
        type: 'filterSelect',
        dictionary: 'SAS_DOC_HEAD_CHK_STATUS'
      },
      {
        name: 'decTime',
        groupName: ['decTimeStart', 'decTimeEnd'],
        label: '录入日期',
        type: 'daterange'
      },
      {
        name: 'contrNo',
        label: '合同号',
        type: 'text',
      },
      {
        name: 'prPersonName',
        label: '报关需求人员',
        type: 'text',
      },
      {
        name: 'middelMan',
        label: '实际操作人员',
        type: 'text',
      },
      {
        name: 'customsPers',
        label: '关务人员',
        type: 'text',
      },
      {
        name: 'gdsNm',
        label: '物料名称',
        type: 'text',
      },
      {
        hidden: this.iEFlag === 'E',
        name: 'taxmark',
        label: '减免税标识',
        type: 'select',
        valueList: [{ id: '', text: '' }, { id: '是', text: '是' }],
      }
    ],
    tableData: {
      columns: [
        {
          prop: 'putrecNo',
          label: '账册编号',
          width: '110px'
        },
        {
          prop: 'decDocNo',
          label: '资料编号',
          width: '100px'
        },
        {
          prop: 'iEDate',
          label: '进出口日期',
          width: '136px'
        },
        {
          prop: 'dDate',
          label: '申报日期',
          width: '136px'
        },
        {
          prop: 'supvModeNm',
          label: '监管方式',
          width: '120px'
        },
        // {
        //   prop: 'partnerName',
        //   label: '收(发)货人名称',
        //   width: '200px'
        // },
        {
          prop: 'decTime',
          label: '录入日期',
          width: '136px'
        },
        {
          prop: 'isauditingNm',
          label: '已审核',
          width: '110px',
          align: 'center'
        },
        {
          prop: 'checkTypeNm',
          label: '复核状态',
          width: '110px',
          align: 'center'
        },
        {
          prop: 'checkPer',
          label: '复核人',
          width: '110px',
          align: 'center'
        },
        {
          prop: 'checkDate',
          label: '复核时间',
          width: '136px'
        },
      ]
    },
    columnsImport: [
      {
        prop: 'dclCurrcd',
        label: '项号'
      },
      {
        prop: 'dclCurrcd',
        label: '报关单份数'
      },
      {
        prop: 'dclCurrcd',
        label: '报关单序号'
      },
      {
        prop: 'dclCurrcd',
        label: '内部货号'
      },
      {
        prop: 'dclCurrcd',
        label: '归并前货号'
      },
      {
        prop: 'dclCurrcd',
        label: 'BOM版本号'
      },
      {
        prop: 'dclCurrcd',
        label: '商品编码'
      },
      {
        prop: 'dclCurrcd',
        label: '商品名称'
      },
      {
        prop: 'dclCurrcd',
        label: '规格型号'
      },
      {
        prop: 'dclCurrcd',
        label: '唛头'
      },
      {
        prop: 'dclCurrcd',
        label: '起始箱号'
      },
      {
        prop: 'dclCurrcd',
        label: '结束箱号'
      },
      {
        prop: 'dclCurrcd',
        label: '箱数'
      },
      {
        prop: 'dclCurrcd',
        label: '每箱数量'
      },
      {
        prop: 'dclCurrcd',
        label: '数量'
      },
      {
        prop: 'dclCurrcd',
        label: '单位'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第一数量'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第一单位'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第二数量'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第二单位'
      },
      {
        prop: 'dclCurrcd',
        label: '单价'
      },
      {
        prop: 'dclCurrcd',
        label: '币制'
      },
      {
        prop: 'dclCurrcd',
        label: '总价'
      },
      {
        prop: 'dclCurrcd',
        label: '原产国'
      },
      {
        prop: 'dclCurrcd',
        label: '每箱毛重'
      },
      {
        prop: 'dclCurrcd',
        label: '毛重'
      },
      {
        prop: 'dclCurrcd',
        label: '每箱净重'
      },
      {
        prop: 'dclCurrcd',
        label: '净重'
      },
      {
        prop: 'dclCurrcd',
        label: '征免方式'
      },
      {
        prop: 'dclCurrcd',
        label: '用途'
      },
      {
        prop: 'dclCurrcd',
        label: '包装种类'
      },
    ],
    // 核注清单表头
    columns33: [
      {
        prop: 'dclCurrcd',
        label: '预录入统一编号'
      },
      {
        prop: 'dclCurrcd',
        label: '核注清单编号'
      },
      {
        prop: 'dclCurrcd',
        label: '企业内部编号'
      },
      {
        prop: 'dclCurrcd',
        label: '清单申报日期'
      },
      {
        prop: 'dclCurrcd',
        label: '监管方式'
      },
      {
        prop: 'dclCurrcd',
        label: '料件、成品标志'
      },
      {
        prop: 'dclCurrcd',
        label: '表体商品项数'
      },
    ],
    // 单损耗列表
    columns44: [
      {
        prop: 'dclCurrcd',
        label: '成品序号'
      },
      {
        prop: 'dclCurrcd',
        label: '成品料号'
      },
      {
        prop: 'dclCurrcd',
        label: '成品编码'
      },
      {
        prop: 'dclCurrcd',
        label: '成品名称'
      },
      {
        prop: 'dclCurrcd',
        label: '料件序号'
      },
      {
        prop: 'dclCurrcd',
        label: '料件料号'
      },
      {
        prop: 'dclCurrcd',
        label: '料件编码'
      },
      {
        prop: 'dclCurrcd',
        label: '料件名称'
      },
      {
        prop: 'dclCurrcd',
        label: '单耗版本号'
      },
      {
        prop: 'dclCurrcd',
        label: '净耗'
      },
      {
        prop: 'dclCurrcd',
        label: '有形损耗'
      },
      {
        prop: 'dclCurrcd',
        label: '无形损耗'
      },
      {
        prop: 'dclCurrcd',
        label: '保税料件比例'
      },
      {
        prop: 'dclCurrcd',
        label: '导入日期'
      },
    ],
    // 预出口列表
    columns55: [
      {
        prop: 'dclCurrcd',
        label: '商品料号'
      },
      {
        prop: 'dclCurrcd',
        label: '商品编码'
      },
      {
        prop: 'dclCurrcd',
        label: '商品名称'
      },
      {
        prop: 'dclCurrcd',
        label: '商品规格'
      },
      {
        prop: 'dclCurrcd',
        label: '料件/成品标志'
      },
      {
        prop: 'dclCurrcd',
        label: '单耗版本号'
      },
      {
        prop: 'dclCurrcd',
        label: '监管方式'
      },
      {
        prop: 'dclCurrcd',
        label: '预出口数'
      },
      {
        prop: 'dclCurrcd',
        label: '预出口日期'
      }
    ],
    // 试算平衡列表--商品料号情况
    columns66: [
      {
        prop: 'dclCurrcd',
        label: '料号'
      },
      {
        prop: 'dclCurrcd',
        label: '商品编码'
      },
      {
        prop: 'dclCurrcd',
        label: '商品名称'
      },
      {
        prop: 'dclCurrcd',
        label: '进口数'
      },
      {
        prop: 'dclCurrcd',
        label: '消耗'
      },
      {
        prop: 'dclCurrcd',
        label: '差异数'
      }
    ],
    // 试算平衡列表--成品对应情况
    columns77: [
      {
        prop: 'dclCurrcd',
        label: '成品序号'
      },
      {
        prop: 'dclCurrcd',
        label: '成品料号'
      },
      {
        prop: 'dclCurrcd',
        label: '成品名称'
      },
      {
        prop: 'dclCurrcd',
        label: '成品规格'
      },
      {
        prop: 'dclCurrcd',
        label: '单耗版本号'
      },
      {
        prop: 'dclCurrcd',
        label: '净耗'
      },
      {
        prop: 'dclCurrcd',
        label: '有形损耗'
      },
      {
        prop: 'dclCurrcd',
        label: '无形损耗'
      }
    ],
    // 出口资料表体
    columns88: [
      {
        prop: 'dclCurrcd',
        label: '项号'
      },
      {
        prop: 'dclCurrcd',
        label: '报关单分数'
      },
      {
        prop: 'dclCurrcd',
        label: '报关单序号'
      },
      {
        prop: 'dclCurrcd',
        label: '商品料号'
      },
      {
        prop: 'dclCurrcd',
        label: '备案序号'
      },
      {
        prop: 'dclCurrcd',
        label: '单耗版本号'
      },
      {
        prop: 'dclCurrcd',
        label: '商品编码'
      },
      {
        prop: 'dclCurrcd',
        label: '商品名称'
      },
      {
        prop: 'dclCurrcd',
        label: '规格型号'
      },
      {
        prop: 'dclCurrcd',
        label: '唛头'
      },
      {
        prop: 'dclCurrcd',
        label: '起始箱号'
      },
      {
        prop: 'dclCurrcd',
        label: '结束箱号'
      },
      {
        prop: 'dclCurrcd',
        label: '箱数'
      },
      {
        prop: 'dclCurrcd',
        label: '每箱数量'
      },
      {
        prop: 'dclCurrcd',
        label: '数量'
      },
      {
        prop: 'dclCurrcd',
        label: '单位'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第一数量'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第一单位'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第二数量'
      },
      {
        prop: 'dclCurrcd',
        label: '法定第二单位'
      },
      {
        prop: 'dclCurrcd',
        label: '单价'
      },
      {
        prop: 'dclCurrcd',
        label: '币制'
      },
      {
        prop: 'dclCurrcd',
        label: '总价'
      },
      {
        prop: 'dclCurrcd',
        label: '最终目的国'
      },
      {
        prop: 'dclCurrcd',
        label: '最终目的国'
      },
      {
        prop: 'dclCurrcd',
        label: '每箱毛重'
      },
      {
        prop: 'dclCurrcd',
        label: '毛重'
      },
      {
        prop: 'dclCurrcd',
        label: '每箱净重'
      },
      {
        prop: 'dclCurrcd',
        label: '净重'
      },
      {
        prop: 'dclCurrcd',
        label: '征免方式'
      },
      {
        prop: 'dclCurrcd',
        label: '用途'
      },
      {
        prop: 'dclCurrcd',
        label: '包装种类'
      }
    ]
  }

  return data
}
