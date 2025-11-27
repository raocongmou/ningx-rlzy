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
    <div v-if="getEASDataloading" class="exportExcelloading"
         v-loading="getEASDataloading"
         element-loading-text="正在同步数据..."
         element-loading-spinner="el-icon-loading"
         element-loading-background="rgba(255,255,255,1)"
    ></div>
    <el-dialog title="减免税成品出库导入" :visible.sync="dialogImport" width="600px">
       <div class='template-link'>
         <a class='template-link-text' href="/rep/upload/file/减免税成品入库导入格式.rar">减免税成品入库导入格式.rar</a>
       </div>
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                accept=".txt,.xls,.xlsx"
                @upLoadCallback="upLoadCallback"
                :uploadAction="uploadUrl"
                drag
                placeholder="只能上传txt、xls、xlsx文件，且不超过20M">
              </UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>

<style>
.template-link{
   padding-bottom: 10px;
   color:blue;
}
.template-link-text:hover{
   text-decoration:underline;
}
</style>

<script>
import * as api from '@/api/crrc/zcJmsProduce'
import tableOption from './data'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'ProduceOutList',
  components: {
    UploadAttach
  },
  data () {
    return {
      exportExcelloading: false,
      getEASDataloading: false,
      dialogImport: false,
      tableOption: tableOption.call(this),
      importForm: {
        attList: []
      }
    }
  },
  computed: {
    uploadUrl () {
      return api.getZcJmsProduceOutUploadUrl()
    }
  },
  methods: {
    fetchData (formData) {
      let apiData = JSON.parse(JSON.stringify(formData))
      let formFieldSet = new Set(Object.keys(apiData))
      if (formFieldSet.has('warehouseOutTime')) { // 查询条件form中有'出库日期'时进行处理
        apiData['warehouseOutTimeStart'] = apiData['warehouseOutTime'][0]
        apiData['warehouseOutTimeEnd'] = apiData['warehouseOutTime'][1]
        apiData['warehouseOutTime'] = ''
      }
      // console.log('apiData=',JSON.stringify(apiData))
      return api.getZcJmsProduceOutList(apiData)
    },
    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },
    handleRefresh () {
      this.$refs.tableCard.query()
    },
    handleGetEASData () {
      this.getEASDataloading = true
      api.getZcJmsProduceOutDatasFromEAS().then(
        setTimeout(res => {
          this.$message.success('数据同步成功！')
          this.getEASDataloading = false
        }, 2000)
      ).catch(e => {
        this.getEASDataloading = false
      })
    },
    handleExport () {
      const formData = this.$refs.tableCard.$refs.dynamicForm.formData
      // console.log('export.formData=',JSON.stringify(formData))
      let apiData = JSON.parse(JSON.stringify(formData))
      let formFieldSet = new Set(Object.keys(apiData))
      if (formFieldSet.has('warehouseOutTime')) { // 查询条件form中有'出库日期'时进行处理
        apiData['warehouseOutTimeStart'] = apiData['warehouseOutTime'][0]
        apiData['warehouseOutTimeEnd'] = apiData['warehouseOutTime'][1]
        apiData['warehouseOutTime'] = ''
      }
      // console.log('apiData=',JSON.stringify(apiData))
      this.exportExcelloading = true
      api.exportZcJmsProduceOutList(apiData).then(res => {
        this.$message.success('导出成功！')
        this.exportExcelloading = false
      }).catch(e => {
        this.exportExcelloading = false
      })
    },
    handleImport () {
      this.dialogImport = true
    },
    upLoadCallback () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    }
  }
}
</script>
