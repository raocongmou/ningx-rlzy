<template>
  <the-page
    v-loading="loadingStatistics"
    element-loading-text="正在统计中，请稍候......"
    element-loading-background="rgba(255,255,255,.5)"
  >
    <div class="formBox topForm">
      <div class="formBox-title"><span>查询条件</span></div>
      <el-form ref="vcForm" :model="form" :rules="form" size="small" label-width="120px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="商品编码" prop="codeTS">
              <el-input v-model="form.codeTS"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品名称" prop="gName">
              <el-input v-model="form.gName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报地海关" prop="masterCuscd">
              <x-filter-select v-model="form.masterCuscd" :list="optionDataSource.codCusCustomsfec"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="进出口方向" prop="iEFlag">
              <x-filter-select v-model="form.iEFlag" :list="iEFlagOptionData"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="原产国/目的国" prop="tradeCountry">
              <x-filter-select v-model="form.tradeCountry" :list="optionDataSource.codCusCountryNew"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报年份" prop="decDate">
              <el-date-picker v-model="form.decDate" value-format="yyyy-MM-dd" type="year"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8" v-show="false">
            <el-form-item label="企业编码">
              <el-input v-model="form.bizopEtpsno"></el-input>
            </el-form-item>
          </el-col>
          <el-col>
            <div style="float: right; padding-right: 20px">
              <el-button-group round>
                <el-button size="mini" title="统计" icon="el-icon-refresh" @click="handleStatistics"></el-button>
                <el-button size="mini" title="搜索" icon="el-icon-search" @click="handleQuery"></el-button>
                <el-button size="mini" title="清除" icon="el-icon-delete" @click="$refs.vcForm.resetFields()"></el-button>
                <el-button size="mini" title="导出" icon="el-icon-printer" @click="handleExport"></el-button>
              </el-button-group>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <el-tabs type="card" style="padding: 0 20px 10px 20px;">
        <table-card
          no-auto-load
          ref="tableCard"
          class="x-table-card--inside"
          border
          height="360"
          size="small"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="tableColumns"
          :getList="fetchData"
          :extraParam="form">
        </table-card>
      </el-tabs>
    </div>
  </the-page>
</template>
<script>
import { getDataSource } from '@/api/common'
import * as api from '@/api/erp/erpPrePrice'
import oriData from './data.js'

export default {
  name: 'ErpPrePrice',
  data () {
    return {
      oriData,
      loadingStatistics: false,
      form: {
        codeTS: '',
        gName: '',
        masterCuscd: '',
        iEFlag: '',
        tradeCountry: '',
        decDate: '',
        bizopEtpsno: '',
      },
      defaultColumns: [
        'iEFlag',
        'decDate',
        'masterCuscd',
        'codeTS',
        'gName',
        'tradeCountry',
        'ilowPrice',
        'ihighPrice',
        'averagePrice',
      ],
      optionDataSource: {
        codCusCustomsfec: [],
        codCusCountryNew: [],
      },
      iEFlagOptionData: [],
    }
  },
  computed: {
    tableColumns () {
      return this.oriData.tableData.columns.filter(el => {
        return this.defaultColumns.includes(el.prop) || el.prop === undefined
      })
    },
  },
  methods: {
    fetchData: api.getList,
    handleQuery () {
      this.validForm(() => {
        this.$refs.tableCard.query({ emsNo: this.form.emlNo })
      })
    },
    handleStatistics () {
      this.loadingStatistics = true
      api.statistics().then(() => {
        this.$message.success('统计成功')
        this.handleQuery()
      }).finally(() => {
        this.loadingStatistics = false
      })
    },
    handleExport () {
      api.exportExcel(this.form)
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
    },
  },
  created () {
    getDataSource(Object.keys(this.optionDataSource).join(',')).then(res => {
      this.optionDataSource = res.data
      this.iEFlagOptionData = [{ id: 'I', text: '进口' }, { id: 'E', text: '出口' }]
    })
  },
  mounted () {
    const userInfo = this.$store.getters.userInfo
    this.form.bizopEtpsno = userInfo.inputCopNo
    this.handleQuery()
  }
}
</script>
<style lang="scss" scoped>
.btn-bar {
  margin-bottom: 10px;
  text-align: right;
}
</style>
