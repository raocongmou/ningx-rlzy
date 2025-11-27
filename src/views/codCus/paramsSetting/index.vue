<template>
  <the-page title="">
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      height="360"
      btnGroup="refresh"
      :actionColumns="actionColumns"
      :getList="fetchData"
      actionColumnWidth="80px"
      @action="handleViewDetail">
      <span slot="header">系统参数设置</span>
    </table-card>
    <el-dialog title="参数修改" width="400px" class="configuration-dialog" :visible.sync="paramsDialogVisible">
      <el-form ref="paramsForm" :model="paramsForm" label-width="80px" :rules="rules">
        <el-row :gutter="10">
          <el-col :span="22">
            <el-form-item label="参数值" prop="setupValue">
              <el-input v-model="paramsForm.setupValue"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="paramsDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleParamsSave">保 存</el-button>
      </div>
    </el-dialog>
  </the-page>
</template>
<script>
import { updateParamsItem, getParamsList } from '@/api/codCus'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'

export default {
  name: 'paramsSetting',
  components: {
    ThePage,
    TableCard
  },
  data () {
    return {
      loading: false,
      paramsDialogVisible: false,
      paramsForm: {
        setupName: '',
        setupDescription: '',
        setupCode: '',
        setupValue: ''
      },
      columns: [
        { prop: 'setupName', label: '参数' },
        { prop: 'setupDescription', label: '描述' },
        { prop: 'setupValue', label: '参数值', width: '80', align: 'center' },
      ],
      // 操作列按钮
      actionColumns: [
        { key: 'edit', label: '修改' }
      ],
      rules: {
        setupValue: [
          { required: true, message: '参数值不能为空', trigger: 'blur' }
        ]
      }
    }
  },
  created () {

  },
  methods: {
    fetchData: getParamsList,
    handleViewDetail (key, row) {
      this.paramsForm.setupValue = row.setupValue
      this.paramsForm.setupCode = row.setupCode
      this.paramsDialogVisible = true
    },
    handleParamsSave () {
      this.$refs.paramsForm.validate((valid) => {
        if (valid) {
          const params = {
            setupCode: this.paramsForm.setupCode,
            setupValue: this.paramsForm.setupValue
          }
          updateParamsItem(params).then(res => {
            this.$refs.tableCard.query()
          })
          this.paramsDialogVisible = false
        } else {
          console.log('error submit!!')
          return false
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
