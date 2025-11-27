<template>
  <el-dialog
      title="销售订单选择"
      width="960px"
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
        size="small"
        label-width="100px"
        action-column-width="160"
        btn-group="refresh,search"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :extra-btns="btnGroup"
        :columns="columns"
        :form="form"
        :formValue="extraParam"
        :get-list="fetchData"
        @extraBtnAction="handleToolBtnClick"
    ></table-card>
  </el-dialog>
</template>
<script>
import { selectZCSaleorders } from '@/api/crrc/zcSaleorder'

export default {
  data () {
    return {
      dialogVisible: false,
      extraParam: {},
      btnGroup: [
        { key: 'handleBack', label: '返回', type: 'default' },
        { key: 'handleOk', label: '确定', type: 'primary' },
      ],
      form: [
        { type: 'text', name: 'proNo', label: '项目号' },
        { type: 'text', name: 'conNo', label: '合同号' },
        { type: 'text', name: 'soNo', label: '销售订单编号' },
        { type: 'text', name: 'csrName', label: '客户名称' },
        { type: 'text', name: 'soDate', label: '订单日期' },
        { type: 'text', name: 'gdsMnto', label: '企业原始料号' },
        { type: 'text', name: 'gdsNm', label: '商品名称' },
      ],
      columns: [
        { minWidth: '100', prop: 'proNo', label: '项目编号' },
        { minWidth: '100', prop: 'conNo', label: '合同编号' },
        { minWidth: '100', prop: 'csrName', label: '客户名称' },
        { minWidth: '100', prop: 'soNo', label: '销售订单编号' },
        { minWidth: '120', prop: 'f1', label: '销售订单编号行号' },
        { minWidth: '100', prop: 'gdsMnto', label: '企业原始料号' },
        { minWidth: '100', prop: 'gdecd', label: '商品编码' },
        { minWidth: '100', prop: 'gdsNm', label: '商品名称' },
        { minWidth: '100', prop: 'specifications', label: '规格型号' },
        { minWidth: '100', prop: 'f2', label: '规范申报要素' },
        { minWidth: '100', prop: 'gdsUnit', label: '企业单位' },
        { minWidth: '100', prop: 'qtyTotal', label: '订单数量' },
        { minWidth: '100', prop: 'qgsize', label: '已清关数量' },
        { minWidth: '100', prop: 'soDate', label: '订单日期' },
      ],
    }
  },
  methods: {
    fetchData: selectZCSaleorders,
    getData (params = {}) {
      this.extraParam = params
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
    getCurrentRow () {
      return new Promise(resolve => {
        resolve(this.$refs.tableCard.getCurrentRow())
      })
    },
    open (params) {
      this.dialogVisible = true
      this.getData(params)
    },
    handleToolBtnClick (key) {
      this[key]()
    },
    handleBack () {
      this.dialogVisible = false
    },
    handleOk () {
      this.getCurrentRow().then(row => {
        this.dialogVisible = false
        this.$emit('ok', row)
      })
    },
    handleOpened () {
      this.getData(this.extraParam)
    }
  }
}
</script>
