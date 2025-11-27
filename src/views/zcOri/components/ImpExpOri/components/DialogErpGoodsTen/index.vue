<template>
  <el-dialog
    width="960px"
    :title="{I:'归并后商品选择', E:'归并前商品选择'}[gMark]"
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
      :extra-param="extraParam"
      :get-list="fetchData"
      @extraBtnAction="handleToolBtnClick"
    ></table-card>
  </el-dialog>
</template>
<script>
import { selectErpGoodsTenList, selectErpPreDtImgList } from '@/api/crrc/impExpOri'
import { dataSourceFormatter } from '@/api/redis'

export default {
  props: {
    // 货物标志
    gMark: {
      type: String,
      default: 'I', // I-进口物料，E-出口产品
    },
  },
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
      ],
      form: [
        { type: 'text', name: 'gdsMtno', label: '物质编码' },
        { type: 'text', name: 'gdecd', label: '商品编码' },
        { type: 'text', name: 'gdsNm', label: '物料名称' },
        { type: 'daterange', name: 'inputDate', label: '录入日期', groupName: ['creatStartDate', 'creatEndDate'] },
      ],
      columns: [
        { minWidth: '100', prop: 'gdsMtno', label: '物质编码' },
        { minWidth: '100', prop: 'gdecd', label: '商品编码' },
        { minWidth: '100', prop: 'gdsNm', label: '物料名称' },
        { minWidth: '100', prop: 'gdsSpcfModelDesc', label: '规格型号' },
        { minWidth: '120', prop: 'dclUnitcd', label: '申报计量单位', formatter: dataSourceFormatter('codCusUnit') },
        { minWidth: '100', prop: 'dclCurrcd', label: '币制', formatter: dataSourceFormatter('codCusCurr') },
        { minWidth: '100', prop: 'originCountry', label: '原产国', formatter: dataSourceFormatter('codCusCountry') },
        { minWidth: '100', prop: 'inputDate', label: '录入日期' },
      ],
    }
  },
  computed: {
    extraParam () {
      return {
        gMark: this.gMark, // I-进口物料，E-出口产品
      }
    },
  },
  methods: {
    fetchData (data) {
      return { I: selectErpGoodsTenList, E: selectErpPreDtImgList }[this.gMark](data)
    },
    getData (params = {}) {
      this.$refs.tableCard.query(params)
    },
    getCurrentRow () {
      return new Promise(resolve => {
        resolve(this.$refs.tableCard.getCurrentRow())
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
    handleOk () {
      this.getCurrentRow().then(row => {
        this.dialogVisible = false
        this.$emit('ok', row)
      })
    },
    handleOpened () {
      this.getData(this.extraParam)
    },
  },
}
</script>
