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
      @extraBtnAction="handleToolBtnClick"
    >
    </table-card>
    <div v-if="exportExcelloading" class="exportExcelloading"
         v-loading="exportExcelloading"
         element-loading-text="正在导出..."
         element-loading-spinner="el-icon-loading"
         element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>

<script>
import * as api from '@/api/crrc/zcAtaComeHead.js'
import tableOption from './data'

export default {
  name: 'TempImportGoodsList',
  data () {
    return {
      exportExcelloading: false,
      tableOption: tableOption.call(this)
    }
  },
  methods: {
    fetchData: api.getTempImportGoodsList,
    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },
    handleRefresh () {
      this.$refs.tableCard.query()
    },
    handleExport () {
      const formData = this.$refs.tableCard.$refs.dynamicForm.formData
      this.exportExcelloading = true
      api.exportTempImportGoodsList(formData).then(res => {
        this.$message.success('导出成功！')
        this.exportExcelloading = false
      }).catch(e => {
        this.exportExcelloading = false
      })
    }
  }
}
</script>
