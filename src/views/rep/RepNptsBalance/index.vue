<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>手册平衡表</span></div>
      <el-form ref="vcForm" :model="formD" :rules="formR" size="small" label-width="120px">
      <el-row>
        <el-col :span="8" class="cus-with-check">
          <el-form-item label="手册编号" prop="emlNo">
            <el-select v-model="formD.emlNo">
              <el-option
                v-for="(opt, optIndex) in emlNoList" :key="optIndex"
                :label="opt.text"
                :value="opt.id"></el-option>
            </el-select>
          </el-form-item>
          <el-checkbox v-model="isAll" class="cus-with-case" false-label="0" true-label="1">全部</el-checkbox>
        </el-col>
        <el-col :span="8">
          <el-form-item label="清单申报日期" style="width: 440px">
            <!--<x-date-range-picker :start.sync="formD.qcDate" :end.sync="formD.dclDate"></x-date-range-picker>-->
            <el-date-picker v-model="formD.qcDate"
                            value-format="yyyy-MM-dd"
                            style="width: 128px"
                            :picker-options="{disabledDate(v){ return handleDisabledDate(v, formD.dclDate)}}"></el-date-picker>
            <span style="padding: 0 10px;">至</span>
            <el-date-picker v-model="formD.dclDate" value-format="yyyy-MM-dd" style="width: 128px" :disabled="checkStockNum"
                            :picker-options="{disabledDate(v){ return handleDisabledDate(v, '', formD.qcDate)}}"></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item>
            <el-checkbox :value="checkStockNum" @change="handleCheckStockNum">使用实际库存数统计</el-checkbox>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-button
          v-for="btn in btnGroup"
          size="mini"
          :key="btn.key"
          :icon="btn.icon"
          :type="btn.type || 'text'"
          @click.native="handleToolBtnClick(btn.key, btn)">{{ btn.label }}
        </el-button>
        <div style="float: right">
          <el-button-group round>
            <el-button size="mini" title="刷新" icon="el-icon-refresh" @click="handleQuery"></el-button>
            <el-button size="mini" title="搜索" icon="el-icon-search" @click="handleQuery"></el-button>
          </el-button-group>
        </div>
      </el-row>
    </el-form>
    <el-tabs v-model="tabActive" type="card" @tab-click="tabsClick" style="padding: 0 20px 10px 20px;">
      <el-tab-pane label="料件库存情况" name="first" :disabled="!checkStockNum" v-show="checkStockNum">
        <table-card
          ref="tableCard"
          class="x-table-card--inside"
          border
          no-auto-load
          height="360"
          size="small"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="oriData.tableData.columns"
          :getList="fetchData"
          :extraParam="formD">
        </table-card>
      </el-tab-pane>
      <el-tab-pane label="成品情况" name="second">
        <table-card
          ref="tableCard2"
          class="x-table-card--inside"
          border
          no-auto-load
          height="360"
          size="small"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="oriData.tableData2.columns"
          :getList="fetchData2"
          :extraParam="formD">
        </table-card>
      </el-tab-pane>
      <el-tab-pane label="料件情况" name="third">
        <table-card
          ref="tableCard3"
          class="x-table-card--inside"
          border
          no-auto-load
          height="360"
          size="small"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :columns="oriData.tableData3.columns"
          :getList="fetchData3"
          :extraParam="formD">
        </table-card>
      </el-tab-pane>
    </el-tabs>
    </div>
    <el-dialog title="导入库存数" :modal-append-to-body="false" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                accept=".txt,.xls,.xlsx"
                @upLoadCallback="dialogImport=false; handleQuery()"
                :uploadAction="uploadAction"
                drag
                placeholder="只能上传txt、xls、xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="导入预出口数量" :modal-append-to-body="false" :visible.sync="dialogImportPre" width="600px">
      <el-form ref="importFormPre" :model="importFormPre">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                accept=".txt,.xls,.xlsx"
                name="import"
                @upLoadCallback="dialogImportPre=false; handleQuery()"
                :uploadAction="uploadActionPre"
                drag
                placeholder="只能上传xls、xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="预出口数量查阅" @opened="handlePreDataView" :modal-append-to-body="false" :visible.sync="dialogPreDataView" width="800px">
      <table-card
        ref="tableCardPre"
        class="x-table-card--inside"
        border
        noAutoLoad
        height="360"
        size="small"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="preColumns"
        :getList="fetchDataPre"
        :extraParam="prePrarm"
      >
      </table-card>
    </el-dialog>
  </the-page>
</template>
<script>
import { dateFormat, createDate } from '@/utils'
import { emlNoImgList } from '@/api/rep/repNptsExecution.js'
import * as api from '@/api/rep/nptsBalance'
import oriData from './data.js'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'RepNptsBalance',
  components: {
    UploadAttach,
  },
  data () {
    return {
      oriData,
      tabActive: 'second',
      dialogImport: false,
      dialogImportPre: false,
      dialogPreDataView: false,
      isAll: '0', // 显示全部账册
      emlNoList: [],
      prePrarm: {
        emlNo: ''
      },
      formD: {
        emlNo: '',
        qcDate: '',
        dclDate: '',
      },
      formR: {
        emlNo: [
          { required: true, message: '手册编号不能为空', trigger: 'change' }
        ]
      },
      btnGroup: [
        { key: 'ImportPre', label: '预出口数量导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Import', label: '导入库存数', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Export', label: '料件情况输出', type: 'primary', icon: 'el-icon-download' },
        { key: 'View', label: '预出口数量查阅', type: 'primary', icon: 'el-icon-view' },
      ],
      importFormPre: {
        attList: []
      },
      importData: {
        importFile: '1'
      },
      importForm: {
        attList: []
      },
      checkStockNum: false,
      preColumns: [
        { prop: 'emlNo', label: '手册编号' },
        { prop: 'gdsMtno', label: '成品料号' },
        { prop: 'gdsSeqno', label: '成品序号' },
        { prop: 'preOutQty', label: '预出口数量' }
      ]
    }
  },
  computed: {
    uploadAction () {
      return api.nptsBalanceImport({ emlNo: this.formD.emlNo })
    },
    uploadActionPre () {
      return api.nptsBalancePreoutImport({ emlNo: this.formD.emlNo })
    }
  },
  watch: {
    isAll () {
      this.getEmlNoList()
    },
  },
  methods: {
    handleDisabledDate (val, min, max) {
      if (min) {
        return createDate(val).getTime() > createDate(min).getTime()
      }
      if (max) {
        return createDate(val).getTime() < createDate(max).getTime()
      }
    },
    fetchData (v) {
      return api.getImgStock(v).then(res => {
        if (res.total) {
          this.formD.dclDate = dateFormat(res.data[0].checkTime, 'yyyy-MM-dd')
        }
        return res
      })
    },
    fetchData2: api.getNptsBalanceExg,
    fetchData3: api.getNptsBalanceImg,
    fetchDataPre: api.getNptsBalancePreout,
    handleView () {
      this.dialogPreDataView = true
      // api.nptsBalancePreoutImport().then(res => {})
    },
    handleImportPre () {
      this.dialogImportPre = true
    },
    handlePreDataView () {
      this.prePrarm.emlNo = this.formD.emlNo
      this.$nextTick(() => {
        this.$refs.tableCardPre.query()
      })
    },
    handleToolBtnClick (key) {
      if (key === 'Import') {
        this.validForm(() => {
          this.dialogImport = true
        })
      } else if (key === 'Export') {
        this.validForm(() => {
          api.nptsBalanceReport(this.formD)
        })
      } else if (key === 'ImportPre') {
        this.handleImportPre()
      } else if (key === 'View') {
        this.handleView()
      }
    },
    tabsClick (label) {
      this.handleQuery()
      const tc = { 'first': 'tableCard', 'second': 'tableCard2', 'third': 'tableCard3' }[this.tabActive]
      this.$refs[tc].doLayout()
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
    handleQuery () {
      this.validForm(() => {
        const tc = { 'first': 'tableCard', 'second': 'tableCard2', 'third': 'tableCard3' }[this.tabActive]
        this.$refs[tc].query({ emsNo: this.formD.emlNo })
        this.$refs[tc].doLayout()
      })
    },
    handleCheckStockNum (v) {
      if (v) {
        this.tabActive = 'first'
      } else {
        this.tabActive = this.tabActive === 'first' ? 'second' : this.tabActive
      }
      this.handleQuery()
      this.$nextTick(() => {
        this.checkStockNum = v
      })
    },
    getEmlNoList () {
      emlNoImgList(this.isAll).then(res => {
        if (res.data.length === 1) {
          this.onlyEdit = true
          this.formD.emlNo = res.data[0].id
        } else {
          this.onlyEdit = false
        }
        this.emlNoList = res.data
      })
    },
  },
  mounted () {
    this.getEmlNoList()
  }
}
</script>
<style lang="scss" scoped>
.gb-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.gui-select {
  display: block;
  width: 300px;
  margin: 40px auto;
}
.gb-dialog .el-dialog__header {
  display: none
}
.el-checkbox-group > label {
    width: 180px;
    margin:0 0 10px 20px;
  }
  .cus-with-check {
    position: relative;
    padding-right: 80px;
  }
  .cus-with-check .cus-with-case {
    position: absolute;
    top: 6px;
    right: 0px;
  }
  .table-pagination {
    margin-top: 10px;
  }
</style>
