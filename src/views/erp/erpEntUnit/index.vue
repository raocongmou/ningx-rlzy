<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>企业单位管理</span></div>
      <el-form ref="form" :model="form" :rules="rules" label-width="130px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="申报单位名称" prop="unitCode">
              <x-filter-select v-model="form.unitCode" size="mini" :list="optionDataSource.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="企业单位名称" prop="entUnitName">
              <el-input v-model.trim="form.entUnitName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单位比例因子" prop="entSfVal">
              <el-input v-model.trim="form.entSfVal"></el-input>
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
import * as api from '@/api/erp/erpEntUnit'
import { getDataSource } from '@/api/common'
import UploadDialog from '@/components/UploadDialog'
export default {
  components: {
    UploadDialog
  },
  data () {
    return {
      importUploadAction: api.importErpEntUnit(),
      loading: false,
      visibleUploadDialogFile: false,
      form: {
        oid: '',
        unitCode: '',
        unitName: '',
        entUnitName: '',
        entSfVal: ''
      },
      rules: {
        unitCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entUnitName: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entSfVal: [
          { validator: (rule, value, callback) => {
            if (value && value <= 0) {
              return callback(new Error('企业单位比例因子不能少于0'))
            } else {
              callback()
            }
          },
          message: '企业单位比例因子不能少于0',
          trigger: 'blur'
          }
        ]
      },
      columns: [
        {
          prop: 'entUnitName',
          label: '企业计量单位名称',
          align: 'center',
        },
        {
          prop: 'unitCode',
          label: '申报计量单位代码',
          align: 'center',
        },
        {
          prop: 'unitName',
          label: '申报计量单位名称',
          align: 'center',
        },
        {
          prop: 'entSfVal',
          label: '企业计量单位比例因子',
        }
      ],
      searchForm: [
        {
          name: 'unitCode', // 字段名
          label: '申报单位名称',
          dataSource: 'codCusUnit',
          type: 'filterSelect',
        },
        {
          name: 'entUnitName',
          label: '企业单位名称',
          type: 'text'
        }
      ],
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', type: 'primary' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
      ],
      infoItem: {},
      infoStatus: 'edit',
      list: [],
      tableNames: 'codCusUnit',
      optionDataSource: {
        codCusUnit: []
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
    fetchData: api.getErpEntUnitList,
    deleteData: api.deleteErpEntUnit,
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleRowClick (row, event, column) {
      this.getInfo(row.oid)
    },
    getInfo (id) {
      if (id) {
        api.viewErpEntUnit(id).then(res => {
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
              this.updateErpEntUnit()
            } else {
              this.addErpEntUnit()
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
    addErpEntUnit () {
      api.addErpEntUnit(this.form).then(res => {
        this.$message({
          message: '保存成功',
          type: 'success'
        })
        this.infoStatus = 'edit'
        this.infoItem = JSON.parse(JSON.stringify(this.form))
        this.getData()
      })
    },
    updateErpEntUnit () {
      api.updateErpEntUnit(this.form).then(res => {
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
