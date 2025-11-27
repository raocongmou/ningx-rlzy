<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>一般贸易执行情况表</span></div>
      <el-form ref="vcForm" :model="formD" :rules="formR" size="small" label-width="120px">
        <el-row>
          <el-col :span="8">
            <el-form-item label=" " prop="ieFlag">
              <el-radio-group v-model="formD.ieFlag">
                <el-radio label="I">进口</el-radio>
                <el-radio label="E">出口</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品编码" prop="codeTS">
              <el-input v-model="formD.codeTS"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="进出境关别" prop="iePort">
              <x-filter-select v-model="formD.iePort" :list="optionDataSource.codCusCustomsfec"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item prop="beginTime" v-show="false"></el-form-item>
            <el-form-item prop="endTime" v-show="false"></el-form-item>
            <el-form-item prop="dateType">
              <el-select slot="label" v-model="formD.dateType">
                <el-option label="申报日期" :value="1"></el-option>
                <el-option label="进出日期" :value="2"></el-option>
              </el-select>
              <x-date-range-picker :start.sync="formD.beginTime" :end.sync="formD.endTime"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品名称" prop="gName">
              <el-input v-model="formD.gName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="统计币制" prop="tradeCurr">
              <x-filter-select v-model="formD.tradeCurr" :list="optionDataSource.codCusCurr"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品规格" prop="gModel">
              <el-input v-model="formD.gModel"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-dropdown @command="handleCommand">
              <el-button size="mini" type="primary" icon="el-icon-download">
                输出 <i class="el-icon-arrow-down el-icon--right"></i>
              </el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item command="ExportSum">汇总</el-dropdown-item>
                <el-dropdown-item command="ExportDetail">明细</el-dropdown-item>
                <el-dropdown-item command="ExportPreDetail">未申报明细</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
            <span style="display: inline-block; margin-right: 1em;">参与统计的报关单份数：<b style="color: red">{{totalEntry}}</b></span>
          </el-col>
          <el-col :span="12">
            <div style="float: right">
              <el-button-group round>
                <el-button size="mini" title="刷新" icon="el-icon-refresh" @click="handleQuery"></el-button>
                <el-button size="mini" title="搜索" icon="el-icon-search" @click="handleQuery"></el-button>
                <el-button size="mini" title="清除" icon="el-icon-circle-close-outline"
                           @click="$refs.vcForm.resetFields()"></el-button>
              </el-button-group>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <el-tabs v-model="tabActive" type="card" @tab-click="tabsClick" style="padding: 0 20px 10px 20px;">
        <el-tab-pane label="汇总" name="first">
          <div class="btn-bar">
            <el-button size="mini" @click="dialogColumnsVisible = true">自定义列表</el-button>
          </div>
          <table-card
            ref="tableCard"
            class="x-table-card--inside"
            border
            no-auto-load
            height="360"
            size="small"
            row-class-name="text-center"
            header-cell-class-name="text-center"
            :columns="tableColumns"
            :getList="fetchData"
            :extraParam="formD">
          </table-card>
        </el-tab-pane>
        <el-tab-pane label="明细" name="second">
          <div class="btn-bar">
            <el-button size="mini" @click="dialogColumnsVisible2 = true">自定义列表</el-button>
          </div>
          <table-card
            ref="tableCard2"
            class="x-table-card--inside"
            border
            no-auto-load
            height="180"
            size="small"
            row-class-name="text-center"
            header-cell-class-name="text-center"
            :columns="tableColumns2"
            :getList="fetchData2"
            :extraParam="formD">
          </table-card>
          <p>未申报数据明细</p>
          <table-card
            ref="tableCard3"
            class="x-table-card--inside"
            border
            no-auto-load
            height="180"
            size="small"
            row-class-name="text-center"
            header-cell-class-name="text-center"
            :columns="tableColumns2"
            :getList="fetchData3"
            :extraParam="formD">
          </table-card>
        </el-tab-pane>
      </el-tabs>
    </div>

    <dialog-checkbox :visible.sync="dialogColumnsVisible"
                     :list="oriData.tableData.columns"
                     :checkedList="defaultColumns"
                     @save="v=>handleCustomColumnsSave(v,'GTSUM')"
                     value-key="prop"></dialog-checkbox>
    <dialog-checkbox :visible.sync="dialogColumnsVisible2"
                     :list="oriData.tableData2.columns"
                     :checkedList="defaultColumns2"
                     @save="v=>handleCustomColumnsSave(v,'GTDETAIL')"
                     value-key="prop"></dialog-checkbox>
  </the-page>
</template>
<script>
import { dateFormat, createDate } from '@/utils'
import { getDataSource } from '@/api/common'
import * as api from '@/api/rep/generalTrade'
import oriData from './data.js'
import XDateRangePicker from '@/components/XDateRangePicker'
import DialogCheckbox from '@/components/DialogCheckbox'

export default {
  name: 'RepGeneralTrade',
  components: {
    XDateRangePicker,
    DialogCheckbox,
  },
  data () {
    return {
      oriData,
      tabActive: 'first',
      formD: {
        ieFlag: 'I',
        codeTS: '',
        iePort: '',
        dateType: 1,
        beginTime: '',
        endTime: '',
        gName: '',
        gModel: '',
        tradeCurr: '',
      },
      formR: {},
      btnGroup: [
        { key: 'Export', label: '输出', type: 'primary', icon: 'el-icon-download' },
      ],
      dialogColumnsVisible: false,
      dialogColumnsVisible2: false,
      defaultColumns: [
        'codeTS',
        'gName',
        'gModel',
        'gQty',
        'gUnitName',
        'declTotal',
        'preGQty',
        'preDeclTotal',
        'tradeCurrName',
      ],
      defaultColumns2: [
        'codeTS',
        'gName',
        'gModel',
        'ciqCode',
        'ciqName',
        'exgVersion',
        'exgNo',
        'gUnitName',
        'gQty',
        'declPrice',
        'declTotal',
        'tradeCurrName',
      ],
      optionDataSource: {
        codCusCustomsfec: [],
        codCusCurr: [],
      },
      totalEntry: 0,
    }
  },
  computed: {
    tableColumns () {
      return this.oriData.tableData.columns.filter(el => {
        return this.defaultColumns.includes(el.prop) || el.prop === undefined
      })
    },
    tableColumns2 () {
      return this.oriData.tableData2.columns.filter(el => {
        return this.defaultColumns2.includes(el.prop) || el.prop === undefined
      })
    },
  },
  methods: {
    fetchData (v) {
      return api.getList(v).then(res => {
        if (res.total) {
          this.formD.dclDate = dateFormat(res.data[0].checkTime, 'yyyy-MM-dd')
        }
        this.totalEntry = res.data.totalEntry
        return {
          ...res,
          data: res.data.sumList
        }
      })
    },
    fetchData2: api.getDetail,
    fetchData3: api.getPreDetail,
    tabsClick (label) {
      this.handleQuery()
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
    // 获取自定义列表
    getColumns () {
      api.conditionQuery().then(res => {
        if (res.data['GTSUM']) {
          this.defaultColumns = res.data['GTSUM'].map(el => el.conKey)
        } else {
          this.saveColumns(this.defaultColumns, 'GTSUM')
        }
        if (res.data['GTDETAIL']) {
          this.defaultColumns2 = res.data['GTDETAIL'].map(el => el.conKey)
        } else {
          this.saveColumns(this.defaultColumns2, 'GTDETAIL')
        }

        console.log(res)
      })
    },
    // 保存自定义列表
    saveColumns (keyList = [], type = 'GTSUM') {
      api.conditionSave({
        conType: type,
        conKeyArray: keyList,
      }).then(res => {
        console.log(res)
      })
    },
    handleExport (list) {
      const exApi = {
        'ExportSum': 'exportListSum',
        'ExportDetail': 'exportListDetail',
        'ExportPreDetail': 'exportListPreDetail',
      }[list]
      api[exApi](this.formD)
    },
    handleCommand (command) {
      this.handleExport(command)
    },
    handleDisabledDate (val, min, max) {
      if (min) {
        return createDate(val).getTime() > createDate(min).getTime()
      }
      if (max) {
        return createDate(val).getTime() < createDate(max).getTime()
      }
    },
    handleQuery () {
      this.validForm(() => {
        switch (this.tabActive) {
          case 'first':
            this.$refs.tableCard.query({ emsNo: this.formD.emlNo })
            break
          case 'second':
            this.$refs.tableCard2.query({ emsNo: this.formD.emlNo })
            this.$refs.tableCard3.query({ emsNo: this.formD.emlNo })
            break
        }
      })
    },
    handleCustomColumnsSave (v, type) {
      const dc = { 'GTSUM': 'defaultColumns', 'GTDETAIL': 'defaultColumns2' }[type]
      this[dc] = v
      this.saveColumns(v, type)
      this.dialogColumnsVisible = false
      this.dialogColumnsVisible2 = false
    }
  },
  created () {
    this.getColumns()
    getDataSource(Object.keys(this.optionDataSource).join(',')).then(res => {
      this.optionDataSource = res.data
    })

    api.getValueByInputCopNo('standardMoney').then(res => {
      this.formD.tradeCurr = res.data.setupValue
    })
  }
}
</script>
<style lang="scss" scoped>
.btn-bar {
  margin-bottom: 10px;
  text-align: right;
}
</style>
