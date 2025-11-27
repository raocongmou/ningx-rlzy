import { getEmlNoList } from '@/api/common'

const dataSource = {}

const data = {
  form: [
    {
      name: 'emsNo', // 字段名
      label: '手册编号',
      type: 'remoteSelect', // 字段类型 [text, select, remoteSelect, radio, hidden]
      dataSource: function (str, cb) {
        if (dataSource.emsNo) {
          cb(dataSource.emsNo)
        } else {
          getEmlNoList('2').then(res => {
            dataSource['emsNo'] = (res.data || []).map(el => {
              el.label = el.text
              return el
            })
            cb(dataSource['emsNo'])
          })
        }
      },
      // 表单验证规则
    },
    {
      name: 'checkTime',
      groupName: ['qcDate', 'dclDate'],
      label: '归并关系时间',
      type: 'daterange'
    }
  ],
  // 料件库存情况
  tableData: {
    columns: [
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: '110px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: '160px'
      },
      {
        prop: 'qty',
        label: '库存数量',
        width: '160px'
      },
      {
        prop: 'rmk',
        label: '备注'
      }
    ]
  },
  // 成品情况
  tableData2: {
    columns: [
      {
        prop: 'putrecSeqno',
        label: '备案序号',
        width: '110px'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: '110px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: '160px'
      },
      {
        prop: 'unitNm',
        label: '申报计量单位',
        width: '160px'
      },
      {
        prop: 'ucnsVerno',
        label: '单耗版本号'
      },
      {
        prop: 'exportQty',
        label: '已出口数'
      },
      {
        prop: 'preOutQty',
        label: '预出口数'
      }
    ]
  },
  // 料件情况
  tableData3: {
    columns: [
      {
        prop: 'gdsSeqno',
        label: '备案序号',
        width: '110px'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: '110px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        minWidth: '200px'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: '110px'
      },
      {
        prop: 'unitNm',
        label: '申报计量单位',
        width: '110px'
      },
      {
        prop: 'importQty',
        label: '已进口数量',
        width: '110px'
      },
      {
        prop: 'useQty',
        label: '已耗用数量',
        width: '110px'
      },
      {
        prop: 'preOutUseQty',
        label: '预出口耗用数量',
        width: '120px'
      },
      {
        prop: 'lossQty',
        label: '损耗数量',
        width: '110px'
      },
      {
        prop: 'preOutLossQty',
        label: '预出口损耗数量',
        width: '120px'
      },
      {
        prop: 'remainMtpckTrfoutQty',
        label: '余料转出数量',
        width: '110px'
      },
      {
        prop: 'reExportQty',
        label: '料件复出数量',
        width: '110px'
      },
      {
        prop: 'sdinQty',
        label: '内销/放弃数量',
        width: '110px'
      },
      {
        prop: 'repayQty',
        label: '后续补税数量',
        width: '110px'
      },
      {
        prop: 'lfmtImprQty',
        label: '边角料内销/复出数量',
        width: '160px'
      },
      {
        prop: 'stockControlQty',
        label: '库存调整数量',
        width: '110px'
      },
      {
        prop: 'surplusQty',
        label: '剩余数量',
        width: '110px'
      },
      {
        prop: 'stockQty',
        label: '实际库存数量',
        width: '110px'
      },
      {
        prop: 'differenceQty',
        label: '差异数量',
        width: '110px'
      },
    ]
  }
}

export default data
