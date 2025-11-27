<template>
  <the-page>
    <table-card
      ref="tableCard"
      class="x-table-card--normal pl-10"
      border
      stripe
      size="small"
      btnGroup="refresh,search"
      labelWidth="96px"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="tableOption.columns"
      :form="tableOption.form"
      :extraBtns="tableOption.btnGroup"
      :getList="fetchData"
      @currentChange="handleCurrentChange"
      @selectionChange="selectionChange"
      @extraBtnAction="handleToolBtnClick"
      @action="handleToolBtnClick"
    >
    </table-card>
    <div v-if="exportExcelloading" class="exportExcelloading"
         v-loading="exportExcelloading"
         element-loading-text="正在导出..."
         element-loading-spinner="el-icon-loading"
         element-loading-background="rgba(255,255,255,1)"
    ></div>

    <dialog-detail
      :visible.sync="detailVisible"
      :action="detailAction"
      :params="rowData"
      @success="$refs.tableCard.refresh()"
    />
  </the-page>
</template>

<script>
import * as api from '@/api/entry/entryHeadCusTax'
import tableOption from './data'
import DialogDetail from './DialogDetail'

export default {
  name: 'EntryHeadCusTaxList',
  components: {
    DialogDetail,
  },
  props: {
    isTabPane: Boolean,
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
        formData: '',
        iEFlag: ''
      })
    }
  },
  data () {
    return {
      exportExcelloading: false,
      getEASDataloading: false,
      dialogImport: false,
      tableOption: tableOption.call(this),
      importForm: {
        attList: [],
      },
      detailVisible: false,
      detailAction: 'add',
      rowData: {},
      selectionRows: [],
    }
  },
  methods: {
    handleCurrentChange (row) {
      this.rowData = row
    },

    selectionChange (rows) {
      this.selectionRows = rows
    },
    fetchData (formData) {
      let apiData = JSON.parse(JSON.stringify(formData))
      let formFieldSet = new Set(Object.keys(apiData))
      if (formFieldSet.has('dclTime')) { // 查询条件form中有'入库日期'时进行处理
        apiData['dclTimeStart'] = apiData['dclTime'][0]
        apiData['dclTimeEnd'] = apiData['dclTime'][1]
        apiData['dclTime'] = ''
      }
      return api.getentryHeadCusTaxList(apiData)
    },
    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },
    handleRefresh () {
      this.$refs.tableCard.query()
    },
    handlePush () {
      const rows = this.$refs.tableCard.getCurrentRow()
      console.log('rows:', rows.oid)
      api.pushSasSpl(rows.oid).then(res => {
        this.$message.success('推送成功！')
        this.$refs.tableCard.refresh()
      })
    },
    handleWarningSetting () {
      this.detailVisible = true
      this.detailAction = 'edit'
    },
    handleExport () {
      // 不改变form表单对象的值，采用深层拷贝
      const formData = this.$refs.tableCard.$refs.dynamicForm.formData
      let apiData = JSON.parse(JSON.stringify(formData))
      let formFieldSet = new Set(Object.keys(apiData))
      if (formFieldSet.has('dclTime')) {
        apiData['dclTimeStart'] = apiData['dclTime'][0]
        apiData['dclTimeEnd'] = apiData['dclTime'][1]
        apiData['dclTime'] = ''
      }
      // console.log('apiData=',JSON.stringify(apiData))
      this.exportExcelloading = true
      api.getentryHeadCusTaxListExport(apiData).then(res => {
        this.$message.success('导出成功！')
        this.exportExcelloading = false
      }).catch(e => {
        this.exportExcelloading = false
      })
    },
  },
}
</script>
