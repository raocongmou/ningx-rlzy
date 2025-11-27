<template>
  <the-page>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      showSelection
      size="small"
      btnGroup="refresh,search,delete"
      :form="searchForm"
      :columns="columns"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      :actionColumns="actionColumns"
      actionColumnWidth="60px"
      @action="handleViewDetail"
      height="360"
      :deleteList="deleteList"
      :getList="fetchData"
      >
      <span slot="header">企业汇率管理</span>
      <template v-slot:toolbarExtraContent>
        <p style="display: inline-block;padding-left: 20px;margin: 0;">汇率请录入 100币制/人民币或100币制/美元金额 如100美元=707.23人民币</p>
      </template>
    </table-card>
    <el-dialog @opened="setDefalutDate" title="获取人民币日汇率" width="400px" class="configuration-dialog" :visible.sync="downByHandVisible">
      <el-form ref="rmbRateForm" :model="rmbRateForm" label-width="80px" :rules="rules">
        <el-row :gutter="10">
          <el-col :span="22">
            <el-form-item label="日期" prop="createDate">
              <el-date-picker
                v-model="rmbRateForm.createDate"
                value-format="yyyy-MM-dd"
                type="date">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button size="small" @click="downByHandVisible = false">取 消</el-button>
        <el-button size="small" type="primary" @click="getRmbRateDay">确 定</el-button>
      </div>
    </el-dialog>
    <el-dialog width="800px" :title="'企业汇率'+infoTitle" :visible.sync="infoVisible">
      <el-form ref="infoForm" :model="infoForm" size="small" label-width="120px" :rules="rules">
        <el-row>
          <el-col :span="12">
            <el-button @click="infoVisible = false" size="mini">返回</el-button>
            <el-button @click="handleSave" size="mini" type="primary">保存</el-button>
          </el-col>
          <el-col style="text-align: right;" v-if="infoType === 'edit'" :span="12">
            <el-button @click="handleInfoPrev" size="mini">上一条</el-button>
            <el-button @click="handleInfoNext" size="mini">下一条</el-button>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="月份" prop="ym">
              <el-date-picker
              style="width: 100%;"
              v-model="infoForm.ym"
              type="month"
              format="yyyyMM"
              value-format="yyyyMM"
              ></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="币制" prop="code">
              <x-filter-select :disabled="infoType === 'edit'" v-model="infoForm.code" :list="codCusCurr"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="兑人民币汇率" prop="rmbRate">
              <el-input v-model="infoForm.rmbRate"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="兑美元汇率" prop="usdRate">
              <el-input v-model="infoForm.usdRate"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="企业汇率导入" :visible.sync="dialogImport" width="600px">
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
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>
<script>
import * as api from '@/api/cop/copExchangeRate'
import * as commonApi from '@/api/common'
import { dateFormat } from '@/utils'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'RmbExchangeRate',
  components: {
    UploadAttach
  },
  data () {
    return {
      loading: false,
      downByHandVisible: false,
      exportExcelloading: false,
      infoVisible: false,
      infoType: 'add',
      infoIndex: 0, // 列表数据排序-for-修改切换上一条、下一条
      codCusCurr: [],
      searchForm: [
        {
          name: 'ym',
          label: '月份',
          type: 'text'
        },
        {
          name: 'code',
          label: '币制',
          type: 'filterSelect',
          dataSource: 'codCusCurr'
        }
      ],
      dialogImport: false,
      importForm: {
        attList: []
      },
      uploadAction: process.env.VUE_APP_BASE_API + '/sas/sasExchangeRateCop/list/rateImport',
      // 操作列按钮
      actionColumns: [
        { key: 'edit', label: '修改' },
      ],
      rmbRateForm: {
        createDate: ''
      },
      infoForm: {
        oid: '',
        ym: '',
        code: '',
        rmbRate: '',
        usdRate: ''
      },
      columns: [
        { prop: 'ym', label: '月份', width: '100px' },
        { prop: 'code', label: '币制代码' },
        { prop: 'name', label: '币制名称' },
        { prop: 'rmbRate', label: '兑人民币汇率' },
        { prop: 'usdRate', label: '兑美元汇率' },
      ],
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload' },
        { key: 'Export', label: '导出Excel', type: 'primary', icon: 'el-icon-download' }, 
        { key: 'DownByHand', label: '获取人民币日汇率', type: 'primary' },
        { key: 'DeleteAll', label: '删除全部', type: 'danger', icon: 'el-icon-delete' }
      ],
      rules: {
        createDate: [
          { required: true, message: '日期不能为空', trigger: 'blur' }
        ],
        ym: [
          { required: true, message: '月份不能为空', trigger: 'blur' }
        ],
        code: [
          { required: true, message: '币制不能为空', trigger: 'blur' }
        ],
        rmbRate: [
          { required: true, message: '汇率不能为空', trigger: 'blur' }
        ],
        usdRate: [
          { required: true, message: '汇率不能为空', trigger: 'blur' }
        ],
      }
    }
  },
  computed: {
    infoTitle: function () {
      const tObj = {
        'add': '新增',
        'edit': '修改'
      }
      return tObj[this.infoType]
    }
  },
  created () {
    const query = 'codCusCurr'
    commonApi.getDataSource(query).then(res => {
      if (res.data) {
        this.codCusCurr = res.data.codCusCurr || []
      }
    })
  },
  methods: {
    fetchData: api.getList,
    deleteList: api.deleteByList,
    handleSave () {
      this.$refs.infoForm.validate((valid) => {
        if (valid) {
          if (this.infoForm.oid) {
            api.updateExchangeRate(this.infoForm).then(res => {
              this.$message.success('保存成功！')
              this.$refs.tableCard.query()
              // this.infoVisible = false
            })
          } else {
            api.addExchangeRate(this.infoForm).then(res => {
              this.$message.success('保存成功！')
              this.$refs.tableCard.query()
              this.infoVisible = false
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 导入成功回调
    upLoadCallback () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    setDefalutDate () {
      this.rmbRateForm.createDate = dateFormat()
      console.log(dateFormat())
    },
    // 上一条
    handleInfoPrev () {
      if (this.infoIndex === 0) {
        this.$message.warning('已经是第一条')
        return
      }
      this.$refs.infoForm.resetFields()
      this.infoIndex--
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getList(params).then(res => {
        if (res.data) {
          for (let key in this.infoForm) {
            this.infoForm[key] = res.data[0][key]
          }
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
      this.$refs.infoForm.resetFields()
      this.infoIndex++
      let params = {
        'pageSize': 1,
        'pageNum': this.infoIndex + 1,
        ...this.$refs.tableCard.$refs.dynamicForm.formData
      }
      api.getList(params).then(res => {
        if (res.data) {
          for (let key in this.infoForm) {
            this.infoForm[key] = res.data[0][key]
          }
        } else {
          this.infoIndex--
        }
      }).catch(e => {
        this.infoIndex--
      })
    },
    handleDeleteAll () {
      this.$confirm('确认删除全部数据？', '提示', { type: 'warning' }).then(() => {
        api.deleteAll().then(res => {
          this.$message.success('删除成功！')
          this.$refs.tableCard.query()
        })
      })
    },
    getRmbRateDay () {
      this.$confirm('同步会覆盖当月的汇率数据，是否确认？', '提示', { type: 'warning' }).then(() => {
        this.$refs.rmbRateForm.validate((valid) => {
          if (valid) {
            api.getOneDayExchange(this.rmbRateForm).then(res => {
              this.$message.success('同步成功！')
              this.$refs.tableCard.query()
              this.downByHandVisible = false
            })
          } else {
            console.log('error submit!!')
            return false
          }
        })
      })
    },
    handleViewDetail (key, row) {
      if (key === 'edit') {
        this.infoType = 'edit'
        this.infoVisible = true
        api.getExchangeRateView(row.oid).then(res => {
          if (res.data) {
            for (let key in this.infoForm) {
              this.infoForm[key] = res.data[key]
            }
          }
        })
      }
    },
    handleToolBtnClick (key) {
      if (key === 'Export') {
        this.exportExcelloading = true
        const data = this.$refs.tableCard.$refs.dynamicForm.formData
        api.exportExcel(data).then(res => {
          this.$message.success('导出成功！')
          this.exportExcelloading = false
        }).catch(e => {
          this.exportExcelloading = false
        })
      } else if (key === 'DownByHand') {
        this.downByHandVisible = true
      } else if (key === 'Add') {
        this.infoType = 'add'
        for (let key in this.infoForm) {
          this.infoForm[key] = ''
        }
        this.infoVisible = true
      } else if (key === 'Import') {
        this.dialogImport = true
      } else if (key === 'DeleteAll') {
        this.handleDeleteAll()
      }
    }
  },
}
</script>
