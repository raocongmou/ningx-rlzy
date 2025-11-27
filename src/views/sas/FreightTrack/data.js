// import { getDictionary } from '@/api/redis'
import localDictionary from './localDictionary'
import Vue from 'vue'
import { getDataSource } from '@/api/redis'

export default function (_this) {
  const dataSource = Vue.observable({})
  const dataSourceFormatter = (tableName) => {
    if (!dataSource[tableName]) {
      getDataSource(tableName).then(res => {
        dataSource[tableName] = res.data[tableName]
        // this.$forceUpdate()
      })
    }
    return (row, col, val) => {
      return ((dataSource[tableName] || []).find(el => el.id === val) || {}).text || val
    }
  }

  return {
    form: [
      {
        name: 'proName', // 字段名
        label: '项目名称',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: '',
      },
      {
        name: 'seqNo',
        label: '业务单据编号',
        type: 'text',
        value: '',
      },
      {
        name: 'transportModel',
        label: '运输方式',
        type: 'text',
        value: '',
      },
      {
        type: 'select',
        name: 'logType',
        label: '物流状态',
        value: '',
        valueList: [
          { id: '', text: '' },
          { id: '0', text: '新增' },
          { id: '1', text: '国外在途' },
          { id: '2', text: '国内在途' },
          { id: '3', text: '运货完成' },
          { id: '4', text: '完成入库' },
        ],
      },
    ],
    columns: [
      {
        'prop': 'logType',
        'label': '物流状态',
        'minWidth': '80',
        'showOverflowTooltip': true,
        formatter (row, column, cellValue) {
          return (localDictionary.logType.find(item => item.id === cellValue) || {}).text || cellValue
        },
      },
      {
        'prop': 'seqNo',
        'label': '业务单据编号',
        'minWidth': '160',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'proName',
        'label': '项目名称',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'gdsNm',
        'label': '首条商品名称',
        'minWidth': '160',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'dclEtpsname',
        'label': '货代企业名称',
        'minWidth': '160',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'transportModel',
        'label': '运输方式',
        'minWidth': '105',
        'showOverflowTooltip': true,
        formatter: dataSourceFormatter('codCusTransf'),
      },
      {
        'prop': 'despPortName',
        'label': '启运港',
        'minWidth': '80',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'despEtdTime',
        'label': '国外启运港时间',
        'minWidth': '110',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'distinatePortName',
        'label': '经停港',
        'minWidth': '86',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationPortName',
        'label': '目的港',
        'minWidth': '86',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationArriveTime',
        'label': '目的港到港时间',
        'minWidth': '110',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationCustomsTime',
        'label': '国内货物报关时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationPassTime',
        'label': '国内货物放行时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'domesticTransportCompany',
        'label': '国内运输企业',
        'minWidth': '100',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'domesticTakeTime',
        'label': '国内运输出发时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'factoryTakeAddress',
        'label': '到货地址',
        'minWidth': '86',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'factoryTakeTime',
        'label': '到货时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'factoryDisburdenTime',
        'label': '卸货完成时间',
        'minWidth': '110',
        'showOverflowTooltip': true,
      },
    ],
    columnsExport: [
      {
        'prop': 'logType',
        'label': '物流状态',
        'minWidth': '80',
        'showOverflowTooltip': true,
        formatter (row, column, cellValue) {
          return (localDictionary.logType.find(item => item.id === cellValue) || {}).text || cellValue
        },
      },
      {
        'prop': 'seqNo',
        'label': '业务单据编号',
        'minWidth': '140',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'proName',
        'label': '项目名称',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'gdsNm',
        'label': '首条商品名称',
        'minWidth': '105',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'dclEtpsname',
        'label': '货代企业名称',
        'minWidth': '105',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'transportModel',
        'label': '运输方式',
        'minWidth': '105',
        'showOverflowTooltip': true,
        formatter: dataSourceFormatter('codCusTransf'),
      },
      {
        'prop': 'deliveryAddress',
        'label': '工厂提货地址',
        'minWidth': '110',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'factoryTakeTime',
        'label': '工厂提货时间',
        'minWidth': '110',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'domesticTransportCompany',
        'label': '国内运输企业',
        'minWidth': '100',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'domesticTakeTime',
        'label': '国内运输出发时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'despPortName',
        'label': '启运港',
        'minWidth': '110',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'despCustomsTime',
        'label': '国内货物报关时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'despPassTime',
        'label': '国内海关放行时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'despEtdTime',
        'label': '启运时间',
        'minWidth': '100',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'distinatePortName',
        'label': '经停港',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationPortName',
        'label': '目的港',
        'minWidth': '86',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationArriveTime',
        'label': '目的港到港时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationCustomsTime',
        'label': '国外报关时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationPassTime',
        'label': '国外海关放行时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'destinationTakeTime',
        'label': '目的港提货时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
      {
        'prop': 'deliveryTime',
        'label': '国外送货时间',
        'minWidth': '120',
        'showOverflowTooltip': true,
      },
    ],
  }
}
