<template>
  <the-page>
    <x-collapse-card title="进出口报关申请退单情况">
      <el-form ref="vcForm" :model="form" :rules="form" size="small" label-width="120px">
        <el-row>
          <el-col :span="8">
            <el-form-item prop="createTimeBegin" v-show="false"></el-form-item>
            <el-form-item prop="createTimeEnd" v-show="false"></el-form-item>
            <el-form-item label="查询日期 从">
              <x-date-range-picker :start.sync="form.createTimeBegin" :end.sync="form.createTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="部门名称" prop="orgDept">
              <x-filter-select v-model="form.orgDept" :list="orgDeptOption"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="进出口类型" prop="iEFlag">
              <el-select v-model.trim="form.iEFlag">
                <el-option label="进口" value="I"></el-option>
                <el-option label="出口" value="E"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col>
            <div style="float: right">
              <el-button-group round>
                <el-button size="mini" title="搜索" icon="el-icon-search" type="primary" @click="handleQuery">搜索
                </el-button>
                <el-button size="mini" title="清除" icon="el-icon-delete" @click="$refs.vcForm.resetFields()">清除
                </el-button>
                <!--<el-button size="mini" title="导出" icon="el-icon-download" type="primary"
                           @click="handleExport"></el-button>-->
              </el-button-group>
            </div>
          </el-col>
        </el-row>
      </el-form>
    </x-collapse-card>

    <table-card
      ref="tableCard"
      style="margin-top: 20px"
      border
      height="360"
      size="small"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :extraBtns="btnGroup"
      :columns="tableColumns"
      :getList="fetchData"
      :extraParam="form"
      @extraBtnAction="handleToolBtnClick"
    >
    </table-card>

    <el-dialog title="明细" :visible.sync="detailVisible" width="1000px">
      <el-button @click="detailVisible = false" type="primary" size="mini">返回</el-button>
      <table-card
        v-if="detailVisible"
        ref="tableCardD"
        class="x-table-card--inside"
        border
        height="360"
        size="small"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="tableColumnsD"
        :getList="fetchDataD"
        :extraParam="formD">
      </table-card>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/cop/copDecDclKPI'
import oriData from './data.js'
import XDateRangePicker from '@/components/XDateRangePicker'

export default {
  name: 'CopDecDclKPI',
  components: {
    XDateRangePicker
  },
  data () {
    return {
      oriData: oriData.call(this),
      form: {
        createTimeBegin: '',
        createTimeEnd: '',
        iEFlag: '',
        orgDept: ''
      },
      formD: {},
      defaultColumns: [
        'orgDept',
        'createUser',
        'backQty',
        'totalQty',
        'backRatio'
      ],
      defaultColumnsD: [
        'bill_NO',
        'create_TIME',
        'org_DEPT',
        'create_USER',
        'reviewr_NAME',
        'reviewr_NOTE',
        'reviewr_TIME'
      ],
      orgDeptOption: [],
      detailVisible: false,
      btnGroup: [
        { key: 'Export', type: 'primary', icon: 'el-icon-download', label: '导出', loading: false }
      ]
    }
  },
  computed: {
    tableColumns () {
      return this.oriData.tableData.columns.filter(el => {
        return this.defaultColumns.includes(el.prop) || el.prop === undefined
      })
    },
    tableColumnsD () {
      return this.oriData.tableDataD.columns.filter(el => {
        return this.defaultColumnsD.includes(el.prop) || el.prop === undefined
      })
    },
  },
  methods: {
    fetchData (v) {
      return api.getCopDecDclKPIList(v).then(res => {
        return {
          ...res,
          data: res.data,
        }
      })
    },
    fetchDataD (v) {
      return api.getCopDecDclKPIDList(v).then(res => {
        return {
          ...res,
          data: res.data,
        }
      })
    },
    handleToolBtnClick (key, btn, data) {
      if (this['handle' + key]) {
        this['handle' + key](data, btn)
      }
    },
    handleQuery () {
      this.validForm(() => {
        this.$refs.tableCard.query()
      })
    },
    handleExport (data, btn) {
      btn.loading = true
      api.exportExcel(this.form).then(res => {
        this.$message.success('导出成功！')
      }).finally(() => {
        btn.loading = false
      })
    },
    handleBackQty (row) {
      this.formD = JSON.parse(JSON.stringify(this.form))
      this.formD.createUser = row.createUser
      this.formD.orgDept = row.orgDept
      this.detailVisible = true
      this.$nextTick(() => {
        this.$refs.tableCardD.query()
      })
    },
    validForm (cb) {
      this.$refs.vcForm.validate((valid) => {
        if (valid) {
          cb()
        } else {
          setTimeout(() => {
            this.$refs.vcForm.clearValidate()
          }, 3000)
        }
      })
    }
  },
  created () {
    const userInfo = this.$store.getters.userInfo
    api.getOrgDeptOption(userInfo.inputCopNo).then(res => {
      this.orgDeptOption = res.data
    })
  },
}
</script>
<style lang="scss" scoped>
.btn-bar {
  margin-bottom: 10px;
  text-align: right;
}
</style>
