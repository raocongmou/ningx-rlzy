<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>{{ titleText }}</span></div>
      <el-form  ref="searchForm" :model="tableQuery" label-width="130px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="企业单位代码" prop="entUnitcdCode">
              <el-input v-model="tableQuery.entUnitcdCode"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="海关单位代码" prop="unitcdCode">
              <el-input v-model="tableQuery.unitcdCode"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <div style="float: right">
            <el-button @click="getData" size="mini" type="primary">搜索</el-button>
            <el-button @click="reset" size="mini">清除</el-button>
          </div>
        </el-row>
      </el-form>
    </div>
    <table-card
        ref="tableCard"
        v-loading="loading"
        class="x-table-card--normal"
        border
        stripe
        size="small"
        v-model="list"
        :extraParam="tableQuery"
        :extraBtns="btnGroup"
        labelWidth="80px"
        @extraBtnAction="handleToolBtnClick"
        @row-click="handleRowClick"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="columns"
        height="360"
        :getList="fetchData">
      </table-card>
      <el-dialog title="企业单位转换导入" :visible.sync="dialogImport" width="600px">
        <el-form ref="importForm" :model="importForm">
          <el-row>
            <el-col :span="24">
              <el-form-item prop="attList">
                <UploadAttach
                  v-model="importForm.attList"
                  accept=".txt,.xls,.xlsx"
                  @upLoadCallback="upLoadCallback"
                  :uploadAction="uploadAction"
                  drag
                  placeholder="只能上传txt、xls、xlsx文件，且不超过20M"></UploadAttach>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-dialog>
      <el-dialog title="企业单位转换" :visible.sync="infoVisible" width="600px">
        <!-- 企业单位转换 -->
        <el-form ref="infoForm" :model="infoForm" size="small" :rules="rules" label-width="130px">
          <el-row>
            <el-col :span="24">
              <el-form-item ref="unitcdCode" label="海关单位代码" prop="unitcdCode">
                <el-input v-model.trim="infoForm.unitcdCode" ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item ref="unitcdName" label="海关单位中文名" prop="unitcdName">
                <el-input v-model.trim="infoForm.unitcdName" :disabled="isView"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item ref="entUnitcdCode" label="企业单位代码" prop="entUnitcdCode">
                <el-input v-model.trim="infoForm.entUnitcdCode" :disabled="isView"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="template-btn">
            <el-col :span="24" style="text-align: center;">
              <el-button type="primary" @click="handleFormSave" size="mini">保存</el-button>
              <el-button @click="infoVisible = false" type="primary" size="mini">返回</el-button>
            </el-col>
        </el-row>
        </el-form>
      </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/erpUnitcdConvert'
import UploadAttach from '@/components/UploadAttach'

export default {
  components: {
    UploadAttach
  },
  data () {
    return {
      loading: false,
      infoVisible: false,
      dialogImport: false,
      tableQuery: {
        entUnitcdCode: '',
        UnitcdCode: ''
      },
      importForm: {
        attList: []
      },
      deregulationOptions: [
        { value: 'Y', text: '是' },
        { value: 'N', text: '否' }
      ],
      oid: '',
      docType: 'view',
      list: [],
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/erpUnitcdConvert/list/importExcel',
      formData: {},
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Edit', label: '修改', type: 'primary' },
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
      ],
      columns: [
        { prop: 'unitcdCode', label: '海关单位代码' },
        { prop: 'unitcdName', label: '海关单位中文名' },
        { prop: 'entUnitcdCode', label: '企业单位代码' },
      ],
      infoForm: {
        oid: '',
        unitcdCode: '',
        unitcdName: '',
        entUnitcdCode: ''
      },
      rules: {
        unitcdCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        unitcdName: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entUnitcdCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
      }
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.oid = v[0].oid
      } else {
        this.oid = ''
      }
    }
  },
  computed: {
    titleText: function () {
      return '企业单位转换'
    }
  },
  created () {
  },
  methods: {
    fetchData: api.getErpUnitcdConvert,
    handleAdd () {
      this.oid = ''
      this.docType = 'add'
      for (let key in this.infoForm) {
        this.infoForm[key] = ''
      }
      this.infoVisible = true
    },
    handleEdit () {
      let currRow = this.$refs.tableCard.getCurrentRow() || {}
      this.oid = currRow.oid || ''
      if (this.oid !== '') {
        this.docType = 'edit'
        this.getInfoData()
      } else {
        this.$message({
          type: 'warning',
          message: '请选择一条记录'
        })
      }
    },
    handleDelete () {
      if (this.oid !== '') {
        this.$confirm('确定删除该记录?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          api.deleteErpUnitcdConvert(this.oid).then(res => {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getData()
          })
        })
      } else {
        this.$message({
          type: 'warning',
          message: '请选择删除记录'
        })
      }
    },
    handleImport () {
      this.dialogImport = true
    },
    // 导入成功回调
    upLoadCallback () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleRowClick (row) {
      this.oid = row.oid
    },
    handleFormSave (res) {
      this.$refs.infoForm.validate((valid) => {
        if (valid) {
          if (this.docType === 'add') {
            api.addErpUnitcdConvert(this.infoForm).then(res => {
              this.$message({
                message: '保存成功',
                type: 'success',
              })
              this.getData()
              this.infoVisible = false
            })
          } else if (this.docType === 'edit') {
            api.updateErpUnitcdConvert(this.infoForm).then(res => {
              this.$message({
                message: '保存成功',
                type: 'success'
              })
              this.getData()
              this.infoVisible = false
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    getInfoData () {
      api.viewErpUnitcdConvert(this.oid).then(res => {
        if (res.data) {
          for (let key in this.infoForm) {
            this.infoForm[key] = res.data[key]
          }
          this.infoVisible = true
        }
      })
    },
    getData () {
      this.$refs.tableCard.query()
    },
    reset () {
      this.$refs.searchForm.resetFields()
    }
  }
}
</script>
<style lang="scss" scoped>
  .form-box {
    background-color: #fff;
    padding: 20px;
    border: 1px solid #ddd;
  }
  .info-box  {
    background-color: #fff;
    padding: 15px;
    border: 1px solid #ddd;
  }
</style>
