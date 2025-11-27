<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>查询条件</span></div>
      <x-dynamic-form
        ref="vcDynamicForm"
        class="cus-form x-query-form"
        size="mini"
        labelWidth = '150px'
        :fields="oriData.form">
        <div class="clearfix" style="width: 100%; margin-top: 10px">
          <div class="float-right">
            <el-button @click="getData" type="primary" size="mini" icon="el-icon-search">搜索</el-button>
            <el-button @click="handleResetFiled" size="mini">清除</el-button>
          </div>
        </div>
      </x-dynamic-form>
    </div>
    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      no-auto-load
      size="mini"
      height="436px"
      labelWidth="80px"
      btnGroup="refresh"
      :extraBtns="btnGroup"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      actionColumnWidth="280"
      :extraParam="formD"
      :columns="oriData.tableData.columns"
      :getList="fetchData"
      @extraBtnAction="handleActions">
    </table-card>
    <DialogReportingServiceList ref="dialogReportingServiceList" :queryForm="formD" :params="{entProperty}"></DialogReportingServiceList>
  </the-page>
</template>
<script>
import { selectReportingServices, exportReportingServices } from '@/api/rep/invEntryComparisonCheck'
import { getEntProperty } from '@/api/cop/copEnt'
import oriData from './data.js'
import TableCard from '@/components/TableCard'
import DialogReportingServiceList from './DialogReportingServiceList'

export default {
  name: 'RepListOfReportingServices',
  inject: {
    parentWindowRouterPush: {
      default: '',
    },
  },
  components: {
    TableCard,
    DialogReportingServiceList
  },
  data () {
    return {
      formD: {},
      entProperty: '',
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-download' },
      ],
    }
  },
  computed: {
    queryParam () {
      return {}
    },
    oriData () {
      return oriData(this, this.entProperty)
    }
  },
  methods: {
    fetchData: selectReportingServices,
    handleResetFiled () {
      this.$refs.vcDynamicForm.resetForm()
    },
    handleActions (key, row) {
      this[`handle${key}`](row)
    },

    handleExport () {
      exportReportingServices(this.formD)
    },
    async getData () {
      const data = await this.$refs.vcDynamicForm.submit()
      this.formD = { ...data, entProperty: this.entProperty }
      return this.$refs.tableCard.query(this.formD)
    },
    activated () {
      if (this.$route.meta.isUseCache) {
        this.getData()
        this.$route.meta.isUseCache = false
      }
    },
    handledeClareQty () {
      this.getData().then(() => {
        this.$refs.dialogReportingServiceList.open()
      })
    }
  },
  mounted () {
    getEntProperty().then(res => {
      this.entProperty = res.data
      this.$nextTick(() => {
        this.getData()
      })
    })
  }
}
</script>
