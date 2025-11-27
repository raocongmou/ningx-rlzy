<template>
  <the-page style="position: relative;">
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal pl-10"
      border
      stripe
      size="small"
      @row-click="handleRowClick"
      :actionColumns="actionColumns"
      :paginationParam="paginationParam"
      @action="handleToolBtnClick"
      labelWidth="80px"
      v-model="list"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.tableData.columns"
      :form="searchform"
      :getList="fetchData">
      <span slot="header">日志查询</span>
    </table-card>
    <el-dialog title="日志详情" width="1000px" class="configuration-dialog" :visible.sync="paramsVisible">
      <el-form ref="paramsForm" :model="paramsForm" size="small" label-width="80px">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="模块名" prop="billType">
              <el-input v-model="paramsForm.billType" readonly=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="操作类型" prop="modfMarknm">
              <el-input v-model="paramsForm.modfMarknm" readonly=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="操作时间" prop="updateTime">
              <el-input v-model="paramsForm.updateTime" readonly=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="操作人员" prop="updateId">
              <el-input v-model="paramsForm.updateId" readonly=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="24">
            <el-form-item label="单据号" prop="billSeqNo">
              <el-input v-model="paramsForm.billSeqNo" readonly=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="24">
            <el-form-item label="修改内容" prop="updateData">
              <el-input v-model="paramsForm.updateData" readonly="" type="textarea"  rows = 5></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/optLog'
import oriData from '@/views/log/components/optLogData'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
export default {
  name: 'optLog',
  components: {
    ThePage,
    TableCard
  },
  props: {
  },
  data () {
    return {
      oriData,
      loading: false,
      isInitialValue: false,
      searchform: [],
      list: [],
      paramsVisible: false,
      paramsForm: {
        updateTime: '',
        modfMarknm: '',
        updateId: '',
        billType: '',
        billSeqNo: '',
        updateData: ''
      },
      btnGroup: [
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' }
      ],
      // 操作列按钮
      actionColumns: [
        { key: 'View', label: '查阅' },
      ],
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 30, 40, 50],
        'pageSize': 40,
        'pageNum': 1,
        'total': 0,
      },
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.setParams(this.list[0])
      }
    }
  },
  computed: {
  },
  methods: {
    // 返回结果
    fetchData: api.getOptLogDataList,
    getData () {
      this.$refs.tableCard.query()
    },
    copyArray (arr) {
      return arr.map((e) => {
        if (typeof e === 'object') {
          return Object.assign({}, e)
        } else {
          return e
        }
      })
    },
    // 查阅
    handleView () {
      // 当不为空时才能查阅
      if (this.paramsForm.updateTime !== '') {
        this.paramsVisible = true
      } else {
        this.$message({
          message: '请选择一条记录',
          type: 'warning'
        })
      }
    },
    handleRowClick (row, event, column) {
      this.setParams(row)
    },
    // 这个方法用于跳转到handleView
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    setParams (data) {
      this.paramsForm.updateTime = data.updateTime
      this.paramsForm.updateId = data.updateId
      this.paramsForm.modfMarknm = data.modfMarknm
      this.paramsForm.billType = data.billType
      this.paramsForm.billSeqNo = data.billSeqNo
      this.paramsForm.updateData = data.updateData
    },
    // 查询表单
    getSearchOptions () {
      this.searchform = this.copyArray(oriData.form)
    }
  },
  mounted () {
    this.$nextTick(function () {
      this.getSearchOptions()
      // this.getCheckAuthority()
    })
  }
}
</script>
