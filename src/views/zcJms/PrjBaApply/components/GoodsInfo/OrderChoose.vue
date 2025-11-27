<template>
  <table-card
    ref="tableCard"
    border
    stripe
    tight
    size="small"
    btnGroup="search,refresh"
    labelWidth="96px"
    :form="tableOption.form"
    :columns="tableOption.columns"
    :getList="fetchData"
  >
  </table-card>
</template>

<script>
import { selectZcPurchaseorderList, addZcPurchaseorderToList } from '@/api/crrc/zcJmsPrjbalist'

export default {
  props: {
    params: {
      type: Object,
      default: () => ({
        dataNo: ''
      })
    }
  },
  data () {
    return {
      tableOption: {
        form: [
          { type: 'text', name: 'seqNo', label: '订单编号', value: '' },
          { type: 'text', name: 'csrName', label: '供应商名称', value: '' },
          { type: 'text', name: 'proNname', label: '项目名称', value: '' }
        ],
        columns: [
          { minWidth: '100', prop: 'soNo', label: '订单编号' },
          {
            minWidth: '80',
            prop: 'chkStatusName',
            // prop: 'chkStatus',
            label: '单据状态',
            // formatter (row, col, val) { return { 'S': '新增' }[val] || val }
          },
          { minWidth: '180', prop: 'csrName', label: '供应商名称' },
          { minWidth: '120', prop: 'proNname', label: '项目名称' },
          { minWidth: '110', prop: 'conNo', label: '合同编号' },
          {
            minWidth: '100',
            prop: 'tradeMode',
            label: '物料类型',
            formatter (row, col, val) {
              return {
                '1': '主机',
                '2': '备品备件',
                '3': '三包',
                '5': '其他'
              }[val] || val
            }
          },
          { minWidth: '140', prop: 'createTime', label: '订单录入日期' }
        ]
      }
    }
  },
  methods: {
    fetchData: selectZcPurchaseorderList,

    save () {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row) {
        addZcPurchaseorderToList(this.params.dataNo, row.seqNo).then(res => {
          this.$emit('success', res)
        })
      } else {
        this.$message.warning('请选择一条数据！')
      }
    }
  }
}
</script>
