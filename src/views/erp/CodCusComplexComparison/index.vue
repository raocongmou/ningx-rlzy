<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>{{ titleText }}</span></div>
      <el-form v-if="!infoVisible" ref="searchForm" :model="tableQuery" label-width="130px" size="small">
        <el-row>
          <el-col :span="6">
            <el-form-item label="商品编码" prop="codeTs">
              <el-input v-model="tableQuery.codeTs"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品名称" prop="gName">
              <el-input v-model="tableQuery.gName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <div style="float: right">
            <el-button @click="getData" size="mini" type="primary">搜索</el-button>
            <el-button @click="reset" size="mini">清除</el-button>
            <el-button @click="handleExport" size="mini" type="primary">导出</el-button>
          </div>
        </el-row>
      </el-form>
    </div>
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
    <table-card
      ref="tableCard"
      v-if="!infoVisible"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      v-model="list"
      :extraParam="tableQuery"
      :extraBtns="btnGroup"
      labelWidth="80px"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      height="360"
      :getList="fetchData">
    </table-card>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/codCusComplexComparison'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'

export default {
  components: {
    ThePage,
    TableCard
  },
  data () {
    return {
      loading: false,
      infoVisible: false,
      dialogImport: false,
      exportExcelloading: false,
      tableQuery: {
        codeTs: '',
        gName: ''
      },
      oid: '',
      docType: 'view',
      list: [],
      formData: {},
      btnGroup: [],
      columns: [
        { prop: 'codeTs', label: 'HS编码' },
        { prop: 'gname', label: '商品名称' },
        { prop: 'lowRate', label: '进口优惠关税' },
        { prop: 'highRate', label: '进口普通关税' },
        { prop: 'outRate', label: '出口关税' },
        { prop: 'regRate', label: '消费税' },
        { prop: 'taxRate', label: '增值税' },
        { prop: 'commRate', label: '一般税率' },
        { prop: 'otherRate', label: '其它费税率' },
        { prop: 'modifyMark', label: '修改标志' }
      ]
    }
  },
  watch: {
    '$route' () {
      this.infoVisible = false
      this.getData()
    }
  },
  computed: {
    titleText: function () {
      return '商品编码税率差异'
    }
  },
  created () {
  },
  methods: {
    fetchData: api.selectCodCusComplexComparisonList,
    handleExport () {
      this.exportExcelloading = true
      api.exportCodCusComplexComparison(this.tableQuery).then(res => {
        this.exportExcelloading = false
        this.$message.success('导出完成')
      }).catch(e => {
        this.exportExcelloading = false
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
