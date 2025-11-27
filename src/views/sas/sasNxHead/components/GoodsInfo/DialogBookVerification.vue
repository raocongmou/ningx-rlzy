<template>
  <el-dialog
    width="960px"
    title="选择"
    :visible.sync="dialogVisible"
    :close-on-click-modal="true"
    :append-to-body="true"
    @opened="handleOpened"
  >
    <table-card
      ref="tableCard"
      class="x-table-card--inside"
      border
      stripe
      no-auto-load
      showSelection
      size="small"
      label-width="100px"
      action-column-width="160"
      btn-group="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :extra-btns="btnGroup"
      :columns="columns"
      :form="form"
      :get-list="fetchData"
      @extraBtnAction="handleToolBtnClick"
    ></table-card>
  </el-dialog>
</template>
<script>
import { getrepEmsSpvBalanceImgList } from '@/api/rep/repEmsSpvBalanceImg'

export default {
  data () {
    return {
      dialogVisible: false,
      btnGroup: [
        { key: 'handleBack', label: '返回', type: 'default' },
        {
          key: 'handleOk',
          label: '确定',
          type: 'primary',
          disabled ({ currentRow }) {
            return !currentRow
          },
        },
        {
          key: 'handleOkAll',
          label: '全部选择',
          type: 'primary',
          disabled ({ currentRow }) {
            return !currentRow
          },
        },
      ],
      form: [
        {
          name: 'createDate',
          groupName: ['qcDate', 'dclTime'],
          label: '查询日期',
          type: 'daterange'
        },
        { type: 'select', name: 'vrfdedMarkcd', label: '核扣标志', value: '0', valueList: [{ text: '未核扣', id: '0' }, { text: '预核扣', id: '1' }, { text: '已核扣', id: '2' }, { text: '已核销', id: '3' }] },
        { type: 'select', name: 'isWriteOff', label: '是否统计当前报核期间前未报核的清单数据', value: '', valueList: [{ text: '全部', id: '' }, { text: '否', id: '0' }, { text: '是', id: '1' }] },
      ],
      columns: [
        { minWidth: '60', prop: 'gdsSeqno', label: '序号' },
        { minWidth: '80', prop: 'gdsMtno', label: '备案料号' },
        { minWidth: '80', prop: 'gdecd', label: '商品编码' },
        { minWidth: '100', prop: 'gdsNm', label: '商品名称' },
        { minWidth: '200', prop: 'endprdGdsSpcfModelDesc', label: '规格型号', showOverflowTooltip: true },
        { minWidth: '60', prop: 'dclUnitNm', label: '申报单位' },
      ],
    }
  },
  methods: {
    fetchData: getrepEmsSpvBalanceImgList,
    async getData (params = {}) {
      await this.$refs.tableCard.query(params)
      this.$refs.tableCard.doLayout()
    },
    getCurrentRow (type) {
      return new Promise(resolve => {
        const rows = this.$refs.tableCard[type === 'all' ? 'getAllRows' : 'getSelectedRows']()
        resolve(rows)
        // resolve(this.$refs.tableCard.getSelectedRows())
      })
    },
    open () {
      this.dialogVisible = true
    },
    handleToolBtnClick (key) {
      this[key]()
    },
    handleBack () {
      this.dialogVisible = false
    },
    handleOk (type) {
      this.getCurrentRow(type).then(row => {
        this.dialogVisible = false
        this.$emit('ok', row)
      })
    },
    handleOkAll () {
      this.handleOk('all')
    },
    handleOpened () {
      this.getData()
    },
  },
}
</script>
