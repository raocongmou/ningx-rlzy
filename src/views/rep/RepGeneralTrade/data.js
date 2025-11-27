// import { getEmlNoList } from '@/api/common'

// const dataSource = {}

const data = {
  form: [],
  // 料件库存情况
  tableData: {
    columns: [
      {
        label: '序号',
        type: 'index',
        width: '50px'
      },
      {
        prop: 'codeTS',
        label: '商品编号',
        minWidth: '110px'
      },
      {
        prop: 'gName',
        label: '商品名称',
        minWidth: '110px'
      },
      {
        prop: 'gModel',
        label: '商品规格',
        minWidth: '110px'
      },
      {
        prop: 'gQty',
        label: '成交数量',
        minWidth: '110px'
      },
      {
        prop: 'gUnitName',
        label: '成交单位',
        minWidth: '110px'
      },
      {
        prop: 'declTotal',
        label: '总价',
        minWidth: '110px'
      },
      {
        prop: 'preGQty',
        label: '预成交数量',
        minWidth: '110px'
      },
      {
        prop: 'preDeclTotal',
        label: '预成交总价',
        minWidth: '110px'
      },
      /*
      {
        prop: 'tradeCurrName',
        label: '币制',
        minWidth: '110px'
      },
      */
      {
        prop: 'firstQty',
        label: '法定第一数量',
        minWidth: '110px'
      },
      {
        prop: 'firstUnitName',
        label: '法定第一计量单位',
        minWidth: '160px'
      },
      {
        prop: 'secondQty',
        label: '法定第二数量',
        minWidth: '110px'
      },
      {
        prop: 'secondUnitName',
        label: '法定第二计量单位',
        minWidth: '160px'
      },
      {
        prop: 'preFirstQty',
        label: '预法定第一数量',
        minWidth: '110px'
      },
      {
        prop: 'preSecondQty',
        label: '预法定第二数量',
        minWidth: '110px'
      },
      {
        prop: 'originCountryName',
        label: '原产国/运抵国',
        minWidth: '110px'
      },
    ]
  },
  // 成品情况
  tableData2: {
    columns: [
      {
        label: '序号',
        type: 'index',
        width: '50px'
      },
      {
        prop: 'codeTS',
        label: '商品编号',
        minWidth: '110px'
      },
      {
        prop: 'gName',
        label: '商品名称',
        minWidth: '110px'
      },
      {
        prop: 'gModel',
        label: '商品规格',
        minWidth: '110px'
      },
      {
        prop: 'ciqCode',
        label: '商品检验检疫编码',
        minWidth: '160px'
      },
      {
        prop: 'ciqName',
        label: '商品检验检疫名称',
        minWidth: '160px'
      },
      {
        prop: 'exgVersion',
        label: '版本号',
        minWidth: '110px'
      },
      {
        prop: 'exgNo',
        label: '货号',
        minWidth: '110px'
      },
      {
        prop: 'gUnitName',
        label: '成交单位',
        minWidth: '110px'
      },
      {
        prop: 'gQty',
        label: '成交数量',
        minWidth: '110px'
      },
      {
        prop: 'declPrice',
        label: '单价',
        minWidth: '110px'
      },
      {
        prop: 'declTotal',
        label: '总价',
        minWidth: '110px'
      },
      {
        prop: 'tradeCurrName',
        label: '币制',
        minWidth: '110px'
      },
      {
        prop: 'firstQty',
        label: '法一数量',
        minWidth: '110px'
      },
      {
        prop: 'firstUnitName',
        label: '法一单位',
        minWidth: '110px'
      },
      {
        prop: 'secondQty',
        label: '法二数量',
        minWidth: '110px'
      },
      {
        prop: 'secondUnitName',
        label: '法二单位',
        minWidth: '110px'
      },
      {
        prop: 'origPlaceCodeName',
        label: '原产地区(进口)',
        minWidth: '110px'
      },
      {
        prop: 'originCountryName',
        label: '原产国',
        minWidth: '110px'
      },
      {
        prop: 'destinationCountryName',
        label: '最终目的国',
        minWidth: '110px'
      },
      {
        prop: 'districtCodeName',
        label: '境内目的地',
        minWidth: '110px'
      },
      {
        prop: 'destCodeName',
        label: '目的地代码',
        minWidth: '110px'
      },
      {
        prop: 'useToName',
        label: '用途',
        minWidth: '110px'
      },
      {
        prop: 'dutyModeName',
        label: '征免方式',
        minWidth: '110px'
      },
    ]
  },
}

export default data
