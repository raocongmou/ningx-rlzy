<template>
  <the-page>
    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      showSelection
      height="360"
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      btnGroup="refresh,delete,search"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      :form="oriData.form"
      :extraBtns="btnGroup"
      :getList="fetchData"
      :deleteList="deleteData"
      :extraParam="extraParam"
      :tabsLabel="tabsLabel"
      @tabsClick="tabsClick"
      @extraBtnAction="handleToolBtnClick">
      <span slot="header">归并关系</span>
    </table-card>
    <el-dialog
      :visible.sync="guideFlag"
      :key="new Date().getTime()"
      class="merger-dialog btnHeader-dialog"
      :width="guideStep===1?'700px':'1200px'">
      <div class="gb-dialog-header" slot="title">
        <el-breadcrumb separator-class="el-icon-arrow-right">
          <el-breadcrumb-item>归并向导</el-breadcrumb-item>
          <el-breadcrumb-item v-if="guideStep === 1">选择物料标志</el-breadcrumb-item>
          <el-breadcrumb-item v-if="guideStep === 2">归并操作</el-breadcrumb-item>
          <el-breadcrumb-item v-if="guideStep === 3">四位商品编码归并操作</el-breadcrumb-item>
        </el-breadcrumb>
        <div>
          <template v-if="guideStep === 1">
            <el-button type="primary" size="mini" icon="el-icon-arrow-left" @click="prevStep">上一步</el-button>
            <el-button type="primary" size="mini" @click="nextStep">下一步<i
              class="el-icon-arrow-right el-icon--right"></i></el-button>
          </template>
          <!--<template v-if="guideStep === 2">
            <el-button type="primary" size="mini" icon="el-icon-arrow-left" @click="prevStep">上一步</el-button>
            <el-button type="primary" size="mini" @click="nextStep">下一步<i
              class="el-icon-arrow-right el-icon&#45;&#45;right"></i></el-button>
            <el-button type="primary" size="mini" icon="el-icon-success" @click="finStep">完成</el-button>
          </template>-->
          <template v-if="guideStep === 2">
            <el-button type="primary" size="mini" icon="el-icon-arrow-left" @click="prevStep">上一步</el-button>
            <el-button type="primary" size="mini" icon="el-icon-success" @click="finStep">完成</el-button>
          </template>
        </div>
      </div>
      <div v-if="guideStep === 1">
        <el-select v-model="selectGMark" placeholder="请选择" class="gui-select">
          <el-option label="料件" value="I"></el-option>
          <el-option label="成品" value="E"></el-option>
        </el-select>
      </div>
      <div v-if="guideStep === 2" style="margin-top: -10px;">
        <guide-ten :gMark="selectGMark"></guide-ten>
      </div>
      <!--<div v-if="guideStep === 3" style="margin-top: -10px;">
        <guide-four :gMark="selectGMark"></guide-four>
      </div>-->
    </el-dialog>
    <el-dialog title="归并关系导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                drag
                v-model="importForm.attList"
                accept=".xlsx"
                :data="{gMarkStr: checkedCities.join(',')}"
                :uploadAction="uploadAction"
                @upLoadCallback="upLoadCallback"
                placeholder="只能上传xlsx文件，且不超过5M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="导入格式选择" :visible.sync="dialogFromVisible" width="300px">
      <el-form :model="selectImportForm">
        <el-checkbox-group v-model="checkedCities">
          <el-checkbox v-for="city in cities" :label="city.id" :key="city.id">{{city.name}}</el-checkbox>
        </el-checkbox-group>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFromVisible=false">取消</el-button>
        <el-button type="primary" @click="importErpDictImgExg">确定</el-button>
      </div>
    </el-dialog>
    <upload-dialog-of-task
      title="异步导入"
      accept=".xls,.xlsx"
      name="import"
      :multiple="false"
      :show-file-list="false"
      :data="{importParam: JSON.stringify({gMarkStr: checkedCities.join(',')}), operate: '归并管理-归并关系[异步导入]', 'operateInterface': 'erpDictImgexgImportService'}"
      :visible.sync="visibleUploadDialogOfTask"
      @done="handleImportDone"
    />
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>
<script>
import * as api from '@/api/erp/erpMerger'
import oriData from './data.js'
import GuideTen from './components/GuideTen'
import UploadAttach from '@/components/UploadAttach'
import UploadDialogOfTask from '@/components/UploadDialogOfTask'
import * as commonApi from '@/api/common'

const cityOptions = [{ id: 'I', name: '料件' }, { id: 'E', name: '成品' }]
export default {
  name: 'erpMergerRea',
  components: {
    UploadAttach,
    UploadDialogOfTask,
    GuideTen,
  },
  data () {
    return {
      checkedCities: [],
      cities: cityOptions,
      oriData,
      extraParam: {
        gMark: 'I',
      },
      tabsLabel: ['料件', '成品'],
      btnGroup: [
        // { key: 'Import', label: '导入归并', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'AsyncImport', label: '导入归并', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'ImportGuid', label: '归并向导', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'AsyncImport', label: '异步导入', type: 'primary', icon: 'el-icon-upload2' },
      ],
      guideFlag: false,
      dialogImport: false,
      dialogFromVisible: false,
      visibleUploadDialogOfTask: false,
      isUploadDialogOfTask: false,
      exportExcelloading: false,
      uploadAction: '/api/erp/erpDictImgexg/list/import',
      importData: {
        importFile: '1',
      },
      importForm: {
        attList: [],
      },
      selectImportForm: {
        attList: [],
      },
      guideStep: 1,
      selectGMark: 'I',
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0,
      },
      erpPreDt: 'N',
    }
  },
  watch: {
    guideFlag: function (v) {
      if (!v) {
        this.$refs.tableCard.query()
      }
    },
  },
  methods: {
    fetchData: api.getErpDictImgexglist,
    deleteData: api.deleteErpDictImgexglist,
    handleToolBtnClick (key) {
      if (key === 'Import') {
        this.dialogFromVisible = true
        this.isUploadDialogOfTask = false
        // this.dialogImport = true
      } else if (key === 'ImportGuid') {
        this.guideFlag = true
      } else if (key === 'Supplement') {
        api.addErpGoodsFourMerge({ 'gMark': 'I' }).then(e => {
          this.$refs.tableCard.fetchData()
        }).catch(() => {
        })
        api.addErpGoodsFourMerge({ 'gMark': 'E' }).then(e => {
          this.$refs.tableCard.fetchData()
        }).catch(() => {
        })
      } else if (key === 'Export') {
        this.exportExcelloading = true
        let obj = this.$refs.tableCard.$refs.dynamicForm.formData
        let newObj = {}
        for (let item in obj) {
          if (obj[item]) {
            if (item === 'dictDate') {
              newObj['dictDateStart'] = obj['dictDate'][0]
              newObj['dictDateEnd'] = obj['dictDate'][1]
            } else {
              newObj[item] = obj[item]
            }
          }
        }
        return api.exportDictImgExgExcel(newObj).then(res => {
          if (res) {
            this.exportExcelloading = false
            this.$message.success('导出完成')
          }
        }).catch(e => {
          this.exportExcelloading = false
        })
      } else if (key === 'AsyncImport') {
        this.isUploadDialogOfTask = true
        this.dialogFromVisible = true
      }
    },
    tabsClick: function (label) {
      if (label === '料件') {
        this.extraParam.gMark = 'I'
      } else if (label === '成品') {
        this.extraParam.gMark = 'E'
      }
      this.$refs.tableCard.query()
    },
    prevStep () {
      if (this.guideStep === 1) {
        this.guideFlag = false
      } else {
        this.guideStep = this.guideStep - 1
      }
    },
    nextStep () {
      this.guideStep = this.guideStep + 1
    },
    finStep () {
      this.guideFlag = false
      this.guideStep = 1
      this.$refs.tableCard.fetchData()
    },
    upLoadCallback () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    importErpDictImgExg () {
      if (this.checkedCities.length === 0) {
        this.$message.warning('请选择数据！')
        return
      }
      this.dialogFromVisible = false
      if (this.isUploadDialogOfTask) {
        this.visibleUploadDialogOfTask = true
      } else {
        this.dialogImport = true
      }
    },
    handleImportDone () {
      this.$alert('操作已加入后台处理队列中...请在右侧后台任务列表中查看处理结果!')
    },
  },
  created () {
    commonApi.getValueByCode('erpPreDt').then(res => {
      this.erpPreDt = res.data.setupValue
    })
  },
}

</script>
<style lang="scss" scoped>
.merger-dialog {
  .el-dialog__body {
    padding-top: 0;
  }
}
.gb-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.gui-select {
  display: block;
  width: 300px;
  margin: 40px auto;
}
</style>
<style>

</style>
