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
    <el-dialog title="减免税货物入库导入" :visible.sync="dialogImport" width="600px">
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

<script>
import * as api from '@/api/crrc/zcJmsGoods'
import tableOption from './data'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'GoodsInList',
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
      return api.getZcJmsGoodsInUploadUrl()
    }
  },
  methods: {
    fetchData (formData) {
      // tablecard传入的formData为const不可变常量，采用深层拷贝
      let apiData = JSON.parse(JSON.stringify(formData))
      let formFieldSet = new Set(Object.keys(apiData))
      if (formFieldSet.has('warehouseInTime')) { // 查询条件form中有'入库日期'时进行处理
        apiData['warehouseInTimeStart'] = apiData['warehouseInTime'][0]
        apiData['warehouseInTimeEnd'] = apiData['warehouseInTime'][1]
        apiData['warehouseInTime'] = ''
      }
      // console.log('apiData=',JSON.stringify(apiData))
      return api.getZcJmsGoodsInList(apiData)
    },
    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },
    handleRefresh () {
      this.$refs.tableCard.query()
    },
    handleGetEASData () {
      this.getEASDataloading = true
      api.getZcJmsGoodsInDatasFromEAS().then(
        setTimeout(res => {
          this.$message.success('数据同步成功！')
          this.getEASDataloading = false
        }, 2000)
      ).catch(e => {
        this.getEASDataloading = false
      })
    },
    handleExport () {
      // 不改变form表单对象的值，采用深层拷贝
      const formData = this.$refs.tableCard.$refs.dynamicForm.formData
      // console.log('export.formData=',JSON.stringify(formData))
      let apiData = JSON.parse(JSON.stringify(formData))
      let formFieldSet = new Set(Object.keys(apiData))
      if (formFieldSet.has('warehouseInTime')) {
        apiData['warehouseInTimeStart'] = apiData['warehouseInTime'][0]
        apiData['warehouseInTimeEnd'] = apiData['warehouseInTime'][1]
        apiData['warehouseInTime'] = ''
      }
      // console.log('apiData=',JSON.stringify(apiData))
      this.exportExcelloading = true
      api.exportZcJmsGoodsInList(apiData).then(res => {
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
    },
  }
}
</script>
