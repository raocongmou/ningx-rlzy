<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>企业币制转换</span></div>
      <el-form ref="form" :model="form" :rules="rules" label-width="130px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="企业币制代码" prop="entCurrCod">
              <el-input v-model.trim="form.entCurrCod"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="企业币制名称" prop="entCurrName">
              <el-input v-model.trim="form.entCurrName"></el-input>
            </el-form-item>
          </el-col>
          <!--<el-col :span="8">
            <el-form-item label="申报币制代码" prop="gdsCurrCode">
              <el-input v-model.trim="form.gdsCurrCode"></el-input>
            </el-form-item>
          </el-col>-->
          <el-col :span="8">
            <el-form-item label="申报币制名称" prop="gdsCurrName">
              <x-filter-select v-model="form.gdsCurrCode" size="mini"
                               :list="optionDataSource.codCusCurr"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="转换汇率" prop="currRate" :rules="form.gdsCurrCode ? rules.required : []">
              <el-input v-model.trim="form.currRate"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      showSelection
      size="small"
      v-model="list"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      btnGroup="refresh,delete,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      :form="searchForm"
      height="360"
      :deleteList="deleteData"
      :getList="fetchData">
    </table-card>
    <upload-dialog
      title="导入"
      accept=".xls,.xlsx"
      name="file"
      :visible.sync="visibleUploadDialogFile"
      :uploadAction="importUploadAction"
      @done="handleImportDone"
    />
  </the-page>
</template>
<script>
import * as api from '@/api/erp/erpEntCurr'
import { getDataSource } from '@/api/common'
import UploadDialog from '@/components/UploadDialog'

export default {
  components: {
    UploadDialog
  },
  data () {
    return {
      importUploadAction: api.importErpEntCurr(),
      loading: false,
      visibleUploadDialogFile: false,
      form: {
        oid: '',
        entCurrCod: '',
        entCurrName: '',
        gdsCurrCode: '',
        gdsCurrName: '',
        currRate: '',
      },
      rules: {
        required: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entCurrCod: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entCurrName: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
      },
      columns: [
        {
          prop: 'entCurrCod',
          label: '企业币制代码 ',
          align: 'center',
        },
        {
          prop: 'entCurrName',
          label: '企业币制名称',
          align: 'center',
        },
        {
          prop: 'gdsCurrCode',
          label: '申报币制代码',
          align: 'center',
        },
        {
          prop: 'gdsCurrName',
          label: '申报币制名称',
          align: 'center',
        },
        {
          prop: 'currRate',
          label: '转换汇率',
        }
      ],
      searchForm: [
        {
          name: 'entCurrCod', // 字段名
          label: '企业币制代码',
          type: 'text',
        },
        {
          name: 'entCurrName',
          label: '企业币制名称',
          type: 'text'
        },
        {
          name: 'gdsCurrCode',
          label: '申报币制名称',
          dataSource: 'codCusCurr',
          type: 'filterSelect',
        }
      ],
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', type: 'primary', icon: 'x-icon-save' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download' },
      ],
      infoItem: {},
      infoStatus: 'edit',
      list: [],
      tableNames: 'codCusCurr',
      optionDataSource: {
        codCusCurr: []
      },
    }
  },
  computed: {
    infoHasChange: function () {
      for (let key in this.form) {
        if (this.form[key] !== this.infoItem[key]) {
          return true
        }
      }
      return false
    },
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.getInfo(v[0].oid)
      } else {
        this.oid = ''
        for (let key in this.form) {
          this.form[key] = ''
        }
        this.infoItem = JSON.parse(JSON.stringify(this.form))
      }
    },
    infoHasChange: function (v) {
      this.$refs.tableCard.toolBtnDisabled = v
    },
  },
  methods: {
    fetchData: api.getErpEntCurrList,
    deleteData: api.deleteErpEntCurr,
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleRowClick (row, event, column) {
      this.getInfo(row.oid)
    },
    getInfo (id) {
      if (id) {
        api.viewErpEntCurr(id).then(res => {
          if (res.data) {
            for (let key in this.form) {
              if (res.data[key] === null || res.data[key] === undefined) {
                this.form[key] = ''
              } else {
                this.form[key] = res.data[key]
              }
            }
            this.infoItem = JSON.parse(JSON.stringify(this.form))
          }
        })
      }
    },
    handleChangeBefore (row, next, oldRow) {
      if (this.infoHasChange && oldRow) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          this.handleSave()
        })
          .catch(() => {
            if (this.infoStatus === 'add') {
              this.infoStatus = 'edit'
            }
            next()
          })
      } else {
        next()
      }
    },
    handleAdd () {
      this.infoStatus = 'add'
      for (let key in this.form) {
        this.form[key] = ''
      }
    },
    handleSave () {
      if (this.infoHasChange) {
        this.$refs.form.validate((valid) => {
          if (valid) {
            if (this.form.oid && this.form.oid !== '') {
              this.updateErpEntCurr()
            } else {
              this.addErpEntCurr()
            }
          } else {
            console.log('error submit!!')
            return false
          }
        })
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.form.clearValidate()
        }, 3000)
      }
    },
    addErpEntCurr () {
      api.addErpEntCurr(this.form).then(res => {
        this.$message({
          message: '保存成功',
          type: 'success'
        })
        this.infoStatus = 'edit'
        this.infoItem = JSON.parse(JSON.stringify(this.form))
        this.getData()
      })
    },
    updateErpEntCurr () {
      api.updateErpEntCurr(this.form).then(res => {
        this.$message({
          message: '保存成功',
          type: 'success'
        })
        this.infoItem = JSON.parse(JSON.stringify(this.form))
        this.getData()
      })
    },
    handleImport () {
      this.visibleUploadDialogFile = true
    },
    handleExport () {
      api.exportCollectCount(this.$refs.tableCard.getFormData())
    },
    handleImportDone () {
      this.getData()
    },
    getData () {
      this.$refs.tableCard.query()
    },
  },
  mounted () {
    getDataSource(this.tableNames).then(res => {
      this.optionDataSource = res.data
    })
  }
}
</script>
