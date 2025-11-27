<template>
  <the-page style="position: relative;">
    <div class="formBox topForm">
      <div class="formBox-title"><span>{{ titleText }}</span></div>
      <el-form ref="infoForm" :model="infoForm" :rules="rules" label-width="140px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="工单编号" prop="workOrderNo">
              <el-input :disabled="qDisable" v-model.trim="infoForm.workOrderNo" maxlength="32"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="成品料号" prop="endprdGdsMtno">
              <x-filter-select :disabled="qDisable" v-model.trim="infoForm.endprdGdsMtno" :list="gdsMtNoData"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="原始单耗版本" prop="endprdGdsVerno">
              <x-filter-select v-model.trim="infoForm.endprdGdsVerno" hiddenId :list="ucnsVernoData"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal pl-10"
      border
      stripe
      showSelection
      size="small"
      v-model="list"
      :extraParam="tableQuery"
      :extraBtns="btnGroup"
      labelWidth="140px"
      height="auto"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,search,delete"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.InternalControlVerColumns"
      :form="oriData.InternalControlVerForm"
      :deleteList="deleteData"
      :getList="fetchData">
    </table-card>
    <el-dialog title="企业内控版本号管理导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                ref="upload"
                name="import"
                v-model="importForm.attList"
                @upLoadCallback="upLoadCallback"
                :data="tableQuery"
                accept=".xls,.xlsx"
                :uploadAction="uploadAction"
                drag
                placeholder="只能上传xls、xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/internalControlVer'
import oriData from './data'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import UploadAttach from '@/components/UploadAttach'
import XFilterSelect from '@/components/XFilterSelect'
export default {
  components: {
    ThePage,
    TableCard,
    UploadAttach,
    XFilterSelect
  },
  props: {
    docTypecd: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      loading: false,
      dialogImport: false,
      qDisable: false,
      oriData,
      list: [],
      gdsMtNoData: [], // 成品料号数据
      ucnsVernoData: [], // 企业原始单耗版本数据
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/erpInternalControlVer/import',
      importForm: {
        attList: []
      },
      infoForm: {
        oid: '',
        workOrderNo: '',
        endprdGdsVerno: '',
        endprdGdsMtno: ''
      },
      infoItem: {}, // 原始详细数据（用于对比是否有修改）
      tableQuery: {
        docTypecd: ''
      },
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: '' },
        { key: 'Save', label: '保存', type: 'primary', icon: '' },
        { key: 'Import', label: '导入', type: 'primary', icon: '' },
        { key: 'Export', label: '输出', type: 'primary', icon: '' },
      ],
      rules: {
        workOrderNo: [
          { required: true, message: '工单编号不能为空', trigger: 'blur' }
        ],
        endprdGdsVerno: [
          { required: true, message: '企业原始单耗版本不能为空', trigger: 'blur' }
        ],
        endprdGdsMtno: [
          { required: true, message: '成品料号不能为空', trigger: 'blur' }
        ],
      }
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        // this.getInfo(v[0])
      } else {
        this.handleAdd()
        this.infoItem = Object.assign({}, this.infoForm)
      }
    },
    'infoForm.endprdGdsMtno': function (newV, oldV) {
      if (newV) {
        this.getUcnsVernoData()
      }
    },
    dialogImport (v) {
      if (!v) {
        this.$refs.upload.clearFiles()
      }
    }
  },
  created () {
    this.tableQuery.docTypecd = this.docTypecd
    this.getSelectData()
  },
  computed: {
    titleText: function () {
      let txt1 = this.docTypecd === '1' ? '账册' : '手册'
      return txt1 + '企业内控版本号管理'
    },
    infoHasChange: function () {
      for (let key in this.infoForm) {
        if (this.infoForm[key] !== this.infoItem[key]) {
          return true
        }
      }
      return false
    }
  },
  methods: {
    fetchData: api.getErpInternalControlVerList,
    deleteData: api.deleteErpInternalControlVer,
    // 获取下拉数据
    getSelectData () {
      api.getSelectGdsMtNoData(this.tableQuery).then(res => {
        this.gdsMtNoData = res.data || []
        if (this.gdsMtNoData.length === 1) {
          this.infoForm.endprdGdsMtno = this.gdsMtNoData[0].id
          this.infoItem = Object.assign({}, this.infoForm)
        }
      })
    },
    getUcnsVernoData () {
      if (this.infoForm.endprdGdsMtno) {
        let params = {
          docTypecd: this.docTypecd,
          gdsMtNo: this.infoForm.endprdGdsMtno
        }
        api.getSelectUcnsVerno(params).then(res => {
          this.ucnsVernoData = res.data
          if (this.ucnsVernoData.length === 1) {
            this.infoForm.endprdGdsVerno = this.ucnsVernoData[0].id
            this.infoItem = Object.assign({}, this.infoForm)
          }
        })
      } else {
        this.ucnsVernoData = []
      }
    },
    // 获取详细
    getInfo (infoData) {
      for (let key in this.infoForm) {
        this.infoForm[key] = infoData[key]
      }
      this.infoItem = Object.assign({}, this.infoForm)
      this.qDisable = true
    },
    handleChangeBefore (row, next, oldRow) {
      if (this.infoHasChange && oldRow) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.handleSave()
          })
          .catch(() => {
            next()
          })
      } else {
        next()
      }
    },
    // 新增事件(清空表单)
    handleAdd () {
      this.infoForm.workOrderNo = ''
      this.infoForm.endprdGdsVerno = ''
      this.infoForm.oid = ''
      this.qDisable = false
      if (this.gdsMtNoData.length !== 1) {
        this.infoForm.endprdGdsMtno = ''
      }
      if (this.ucnsVernoData.length !== 1) {
        this.infoForm.endprdGdsVerno = ''
      }
    },
    // 保存事件
    handleSave () {
      this.$refs.infoForm.validate((valid) => {
        if (valid) {
          this.infoItem = Object.assign({}, this.infoForm)
          let data = {
            ...this.infoForm,
            docTypecd: this.docTypecd
          }
          if (this.infoForm.oid && this.infoForm.oid !== '') {
            api.updateErpInternalControlVer(data).then(res => {
              this.$message({
                message: '修改成功！',
                type: 'success'
              })
              this.$refs.tableCard.query()
            })
          } else {
            api.addErpInternalControlVer(data).then(res => {
              this.$message({
                message: '新增成功！',
                type: 'success'
              })
              this.$refs.tableCard.query().then(res => {
                this.infoItem = Object.assign({}, this.infoForm)
              })
            })
          }
        } else {
          return false
        }
      })
    },
    // 导入事件
    handleImport () {
      this.dialogImport = true
    },
    // 输出事件
    handleExport () {
      if (this.list.length > 0) {
        this.$refs.tableCard.$refs.dynamicForm.submit().then(query => {
          for (let key in query) {
            if (query[key] === undefined) {
              query[key] = ''
            }
          }
          let data = {
            docTypecd: this.docTypecd,
            ...query
          }
          api.exportExcel(data).then(res => {})
        })
      }
    },
    // 列表行点击事件
    handleRowClick (row, event, column) {
      this.getInfo(row)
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
  }
}
</script>
