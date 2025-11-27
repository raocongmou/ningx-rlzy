<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      showSelection
      height="360"
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      btnGroup="refresh,delete,search"
      :columns="columns"
      :form="searchForm"
      noAutoLoad
      :extraBtns="btnGroup"
      :getList="fetchData"
      :deleteList="deleteData"
      :extraParam="extraParam"
      @extraBtnAction="handleToolBtnClick">
      <span slot="header">出货版本设定</span>
    </table-card>
    <el-dialog title="出货版本设定-修改" @close="handleInfoClose" :visible.sync="dialogInfoVisble" width="800px">
      <el-form ref="infoForm" :model="infoForm" :rules="rules" label-width="100px" size="small">
        <el-row style="margin-bottom: 10px;">
          <el-col :span="24" style="text-align: right">
            <el-button @click="handleInfoPrev" size="small">上一条</el-button>
            <el-button @click="handleInfoNext" size="small">下一条</el-button>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="成品料号" prop="gdsMtno">
              <el-input disabled v-model.trim="infoForm.gdsMtno"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="BOM版本号" prop="ucnsVernoBom">
              <el-input v-model.trim="infoForm.ucnsVernoBom"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单耗版本号" prop="ucnsVernoCm">
              <el-input disabled v-model.trim="infoForm.ucnsVernoCm"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-algin: center;">
          <el-button @click="dialogInfoVisble = false" size="small">返回</el-button>
          <el-button @click="handleUpdateSave" type="primary" size="small">保存</el-button>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="数据导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                ref="upload"
                name="import"
                @upLoadCallback="handleUpLoaded"
                accept=".xlsx"
                :uploadAction="uploadAction"
                :data="extraParam"
                drag
                placeholder="只能上传xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/goodsVersions'
import UploadAttach from '@/components/UploadAttach'
export default {
  name: 'goodsVersion',
  components: {
    UploadAttach
  },
  props: {
    category: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      dialogInfoVisble: false,
      dialogImport: false,
      infoIndex: 0, // 列表数据排序-for-修改切换上一条、下一条
      uploadAction: '',
      btnGroup: [
        { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download' },
      ],
      extraParam: {
        category: this.category
      },
      searchForm: [
        { name: 'gdsMtno', label: '成品料号', type: 'text', value: '' },
        { name: 'ucnsVernoBom', label: 'BOM版本号', type: 'text', value: '' },
        { name: 'ucnsVernoCm', label: '单耗版本号', type: 'text', value: '' },
      ],
      infoForm: {
        oid: '',
        gdsMtno: '',
        ucnsVernoBom: '',
        ucnsVernoCm: ''
      },
      columns: [
        { prop: 'gdsMtno', label: '成品料号', align: 'center' },
        { prop: 'ucnsVernoBom', label: 'BOM版本号', align: 'center' },
        { prop: 'ucnsVernoCm', label: '单耗版本号', align: 'center' },
      ],
      rules: {
        gdsMtno: [{ required: true, message: '成品料号不能为空', trigger: 'blur' }],
        ucnsVernoBom: [{ required: true, message: 'BOM版本号不能为空', trigger: 'blur' }],
        ucnsVernoCm: [{ required: true, message: '单耗版本号不能为空', trigger: 'blur' }],
      }
    }
  },
  mounted () {
    this.$refs.tableCard.query()
  },
  created () {
    this.uploadAction = api.getImportUrl()
  },
  activated () {
    this.$nextTick(() => {
      this.$refs.tableCard.doLayout()
    })
  },
  methods: {
    fetchData: api.getGoodsVersionList,
    deleteData: api.deleteGoodsVersionByList,
    handleEdit () {
      let rowData = this.$refs.tableCard.getCurrentRow()
      if (rowData) {
        // 获取数据在总集合中的排序
        let rows = this.$refs.tableCard.list
        let pagination = this.$refs.tableCard.pagination
        for (let i = 0; i <= rows; i++) {
          if (rowData.oid === rows[i]) {
            this.infoIndex = (pagination.pageNum - 1) * pagination.pageSize + i
            break
          }
        }

        this.dialogInfoVisble = true
        api.getGoodsVersionInfo(rowData.oid).then(res => {
          if (res.data) {
            this.infoForm.gdsMtno = res.data.gdsMtno
            this.infoForm.ucnsVernoBom = res.data.ucnsVernoBom
            this.infoForm.ucnsVernoCm = res.data.ucnsVernoCm
            this.infoForm.oid = res.data.oid
          } else {
            this.$message.error('数据加载失败')
          }
        })
      } else {
        this.$message.warning('请选择一条数据！')
      }
    },
    handleUpdateSave () {
      this.$refs.infoForm.validate((valid, errorFiled) => {
        if (valid) {
          let params = {
            ...this.infoForm,
            ...this.extraParam
          }
          api.updateGoodsVersionItem(params).then(res => {
            this.$message.success('修改成功')
          })
        }
      })
    },
    handleInfoClose () {
      this.$refs.tableCard.query()
    },
    handleImport () {
      this.dialogImport = true
    },
    handleExport () {
      let obj = this.$refs.tableCard.$refs.dynamicForm.formData
      let newObj = {
        gdsMtno: obj['gdsMtno'] || '',
        ucnsVernoBom: obj['ucnsVernoBom'] || '',
        ucnsVernoCm: obj['ucnsVernoCm'] || '',
        ...this.extraParam
      }
      api.exportExcelGoodsVersion(newObj)
    },
    handleUpLoaded () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    // 上一条
    handleInfoPrev () {
      if (this.infoIndex === 0) {
        this.$message.warning('已经是第一条')
        return
      }
      this.infoIndex--
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getGoodsVersionList(params).then(res => {
        if (res.data) {
          this.infoForm.gdsMtno = res.data[0].gdsMtno
          this.infoForm.ucnsVernoBom = res.data[0].ucnsVernoBom
          this.infoForm.ucnsVernoCm = res.data[0].ucnsVernoCm
          this.infoForm.oid = res.data[0].oid
        } else {
          this.infoIndex++
        }
      }).catch(e => {
        this.infoIndex++
      })
    },
    // 下一条
    handleInfoNext () {
      let pagination = this.$refs.tableCard.pagination
      if (this.infoIndex === (pagination.total - 1)) {
        this.$message.warning('已经是最后一条')
        return
      }
      this.infoIndex++
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getGoodsVersionList(params).then(res => {
        if (res.data) {
          this.infoForm.gdsMtno = res.data[0].gdsMtno
          this.infoForm.ucnsVernoBom = res.data[0].ucnsVernoBom
          this.infoForm.ucnsVernoCm = res.data[0].ucnsVernoCm
          this.infoForm.oid = res.data[0].oid
        } else {
          this.infoIndex--
        }
      }).catch(e => {
        this.infoIndex--
      })
    },
    // 统一按钮点击
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
  }
}
</script>
