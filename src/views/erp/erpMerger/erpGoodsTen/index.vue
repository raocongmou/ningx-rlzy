<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>归并后商品</span></div>
      <el-form ref="infoForm" :model="infoForm" :rules="rules" label-width="130px" size="small">
        <el-row>
          <el-col :span="6">
            <el-form-item label="物料标志" prop="gMark">
              <x-filter-select v-model="infoForm.gMark" :list="gMarkOptions" :disabled="onlyEdit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="商品编码" prop="gdecd">
              <el-input @blur="handleGdecdBlur" @keyup.enter.native="showGdecdDialog" placeholder="输入四位商品编码回车选择商品"
                        v-model.trim="infoForm.gdecd"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="商品名称" prop="gdsNm">
              <el-input v-model.trim="infoForm.gdsNm"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="规格型号" prop="gdsSpcfModelDesc">
              <el-input v-model.trim="infoForm.gdsSpcfModelDesc" :maxlength="255"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="物资编码" prop="gdsMtno">
              <el-input :disabled="infoStatus==='edit'" v-model.trim="infoForm.gdsMtno"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申报计量单位" prop="dclUnitcd">
              <x-filter-select v-model="infoForm.dclUnitcd" :list="optionData.codCusUnit"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="法定计量单位" prop="lawfUnitcd">
              <x-filter-select v-model="infoForm.lawfUnitcd" :list="optionData.codCusUnit" disabled></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="法定第二计量单位" prop="secdLawfUnitcd">
              <x-filter-select v-model="infoForm.secdLawfUnitcd" :list="optionData.codCusUnit"
                               disabled></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="主料标志" prop="adjmtrMarkcd" :rules="infoForm.gMark==='I'?rules.adjmtrMarkcd:[]">
              <x-filter-select v-model="infoForm.adjmtrMarkcd" :list="adjmtrMarkOptions"
                               :disabled="gMarkForE"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="原产国(地区)" prop="originCountry">
              <x-filter-select v-model="infoForm.originCountry" :list="optionData.codCusCountry"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="征免方式" prop="lvyrlfModecd">
              <x-filter-select v-model="infoForm.lvyrlfModecd" :list="optionData.codCusLevymode"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="币制" prop="dclCurrcd">
              <x-filter-select v-model="infoForm.dclCurrcd" :list="optionData.codCusCurr"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="单价" prop="dclUprcAmt">
              <el-input v-model.number="infoForm.dclUprcAmt"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="归并后序号" prop="gdsSeqno">
              <el-input v-model.trim="infoForm.gdsSeqno" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="录入日期" prop="inputDate">
              <el-input v-model="infoForm.inputDate" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="规范申报" prop="normGdsSpcfModelDesc">
              <el-input v-model.trim="infoForm.normGdsSpcfModelDesc" :maxlength="255">
                <el-button type="primary" @click.native="showModelDescDialog" slot="append" icon="el-icon-more"></el-button>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="备注" prop="rmk">
              <el-input v-model.trim="infoForm.rmk"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label="不备案" prop="noDeclareBind">
              <el-checkbox v-model.trim="noDeclareBind" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      showSelection
      size="small"
      :extraBtns="btnGroup"
      v-model="list"
      :paginationParam="paginationParam"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      btnGroup="refresh,delete,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.tableData.columns"
      :form="oriData.form"
      height="360"
      :deleteList="deleteData"
      :getList="fetchData">
    </table-card>
    <el-dialog title="归并后商品导入" :visible.sync="dialogImport" width="600px">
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
    <el-dialog title="商品信息" :modal-append-to-body="false" :visible.sync="gdecdDialog" width="800px">
      <table-card
        ref="chooseTableCard"
        class="noBox"
        border
        stripe
        rowKey="pkSeq"
        size="small"
        noAutoLoad
        :extraParam="chooseQuery"
        :extraBtns="gdecdBtnGroup"
        @current-change="handleChooseRowClick"
        @extraBtnAction="handleToolBtnClick"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="goodsColumns"
        height="360"
        :getList="chooseData">
      </table-card>
    </el-dialog>
    <el-dialog title="商品编码检查" :modal-append-to-body="false" :visible.sync="changeCheckDialog" width="1000px">
      <table-card
        ref="changeCheckTableCard"
        class="noBox"
        border
        stripe
        :defaultCkFirstItem="false"
        size="small"
        :extraParam="changeCheckQuery"
        :extraBtns="checkBtnGroup"
        @current-change="handleChooseRowClick"
        @extraBtnAction="handleToolBtnClick"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="oriData.tableData.changeCheckColumns"
        :getList="changeCheckData">
      </table-card>
    </el-dialog>
    <el-dialog title="商品规范申报" @opened="handleModelDescOpended" :visible.sync="dialogModelDescVisible" width="800px">
      <el-row>
        <el-col :span="24">
          <el-button @click="setModelDesc" type="primary" size="mini">确认</el-button>
          <el-button @click="dialogModelDescVisible = false" type="primary" size="mini">返回</el-button>
          <span style="padding: 0 5px 0 20px">商品编码</span>
          <el-tag size="small">{{infoForm.gdecd}}</el-tag>
        </el-col>
      </el-row>
      <el-row style="padding-top: 10px;" :gutter="10">
        <el-col :span="16">
          <el-form ref="modelDescForm" class="table-form" :rules="rules2" :model="modelDescForm" size="mini">
            <el-row class="thead-row">
              <el-col :span="9">
                <span class="">规格名称</span>
              </el-col>
              <el-col :span="9">
                <span>规格值</span>
              </el-col>
              <el-col :span="6"><span>是否必填</span></el-col>
            </el-row>
            <el-row v-for="(item, index) in modelDescList" :key="index">
              <el-col :span="9">
                <span>{{item.element}}</span>
              </el-col>
              <el-col :span="9">
                <el-form-item v-if="index === 0" prop="element">
                  <x-filter-select v-model="modelDescForm.element" :list="elementList"></x-filter-select>
                </el-form-item>
                <el-form-item  v-if="index === 1" prop="element_enjoy">
                  <x-filter-select v-if="index === 1" v-model="modelDescForm.element_enjoy" :list="elementEnjoyList"></x-filter-select>
                </el-form-item>
                <el-form-item  v-if="index > 1" :prop="'element'+index">
                  <el-input v-model.trim="modelDescForm['element'+index]"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <span>{{item.elementNull === '1'?'必填':'非必填'}}</span>
              </el-col>
            </el-row>
            <el-row class="thead-row">
              <el-col :span="9">
                <span>规格型号</span>
              </el-col>
              <el-col :span="9">
                <span>{{modelDescFormStr}}</span>
              </el-col>
              <el-col :span="6"></el-col>
            </el-row>
          </el-form>
        </el-col>
        <el-col :span="8">
          <el-tag type="warning" effect="plain" class="tip-tag" style="height: auto;white-space: normal">
            规格型号（若所列要素已存在于申报的商品名称中，不要在下栏重复申报，必填项除外）。
            规范申报要素要求以当年《中华人民共和国海关进出口商品规范申报目录（中国海关出版社）要求为准》。
          </el-tag>
        </el-col>
      </el-row>
      <el-row>
      </el-row>
    </el-dialog>

    <upload-dialog-of-task
      title="异步导入"
      accept=".xls,.xlsx"
      name="import"
      :multiple="false"
      :show-file-list="false"
      :data="{operate: '归并管理-归并后商品[异步导入]', operateInterface: 'erpGoodsTenImportService'}"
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
import * as commonApi from '@/api/common'
import { getSelectByCodeTs } from '@/api/codCus'
import oriData from './data.js'
import UploadAttach from '@/components/UploadAttach'
import UploadDialogOfTask from '@/components/UploadDialogOfTask'

export default {
  name: 'erpGoodsTen',
  components: {
    UploadDialogOfTask,
    UploadAttach
  },
  data () {
    return {
      oriData,
      loading: false,
      dialogImport: false,
      gdecdDialog: false,
      changeCheckDialog: false,
      dialogModelDescVisible: false,
      exportExcelloading: false,
      elementList: [],
      elementEnjoyList: [],
      modelDescList: [],
      modelDescForm: {},
      infoStatus: 'edit',
      infoItem: {},
      list: [],
      gMarkOptions: [],
      adjmtrMarkOptions: [],
      uploadAction: process.env.VUE_APP_BASE_API + '/erp/erpGoodsTen/list/import',
      visibleUploadDialogOfTask: false,
      importForm: {
        attList: []
      },
      optionData: {
        codCusCurr: [],
        codCusCountry: [],
        codCusUnit: [],
        codCusLevymode: []
      },
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0
      },
      noDeclareBind: false,
      infoForm: {
        oid: '',
        gMark: '',
        gdecd: '',
        gdsNm: '',
        adjmtrMarkcd: '',
        originCountry: '',
        lvyrlfModecd: '',
        gdsSpcfModelDesc: '',
        gdsMtno: '',
        gdsSeqno: '',
        inputDate: '',
        dclUnitcd: '',
        dclCurrcd: '',
        dclUprcAmt: '',
        lawfUnitcd: '',
        secdLawfUnitcd: '',
        normGdsSpcfModelDesc: '',
        rmk: '',
        noDeclare: '',
      },
      chooseQuery: {
        codeTS: ''
      },
      changeCheckQuery: {
        codeT: ''
      },
      chooseItem: {},
      btnGroup: [
        // { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Save', label: '保存', type: 'primary' },
        { key: 'ChangeCheck', label: '商品编码检查', type: 'primary' },
        { key: 'CheckGdsSpcfModelDesc', label: '规范申报检查', type: 'primary' },
        { key: 'UpdateGds', label: '自动更新企业物料', type: 'primary' },
        { key: 'ExportTenExcel', label: '导出EXCEL', type: 'primary' },
        { key: 'AsyncImport', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
      ],
      gdecdBtnGroup: [
        { key: 'ConfirmGdecd', label: '确认', type: 'primary' },
        { key: 'BackGdecd', label: '返回', type: 'primary' },
      ],
      checkBtnGroup: [
        { key: 'BackIndex', label: '返回', icon: 'el-icon-back', type: 'defalut' },
        { key: 'ExportExcel', label: '导出', icon: 'el-icon-download', type: 'primary' },
        { key: 'UpdateLawUnit', label: '更新归并后商品法定单位', type: 'primary' },
      ],
      goodsColumns: [
        { prop: 'pkSeq', label: '序号', width: '50px', align: 'center' },
        { prop: 'codeT', label: 'HS编码', width: '80px', align: 'center' },
        { prop: 'codeS', label: '附加编码', width: '80px', align: 'center' },
        { prop: 'gName', label: '商品名称' },
        { prop: 'unitName1', label: '法定单位', width: '80px', align: 'center' },
        { prop: 'unitName2', label: '法定第二单位', width: '100px', align: 'center' }
      ],
      rules: {
        gdecd: [
          { required: true, message: '商品编码不能为空', trigger: 'blur' },
          { max: 10, min: 10, message: '只能为10位', trigger: 'blur' }
        ],
        dclUnitcd: [
          { required: true, message: '申报计量单位不能为空', trigger: 'blur' },
        ],
        adjmtrMarkcd: [
          { required: true, message: '主料标志不能为空', trigger: 'blur' }
        ],
        gdsMtno: [
          { required: true, message: '物资编码不能为空', trigger: 'blur' }
        ]
      },
      rules2: {
        noEmpty: { required: true, message: '此项不能为空', trigger: 'blur' }
      }
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.getInfo(v[0].oid)
      } else {
        this.oid = ''
        for (let key in this.infoForm) {
          this.infoForm[key] = ''
        }
        this.infoForm.gMark = 'I'
        this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
      }
    },
    infoHasChange: function (v) {
      this.$refs.tableCard.toolBtnDisabled = v
    },
    noDeclareBind: function (v) {
      if (v) {
        this.infoForm.noDeclare = '1'
      } else {
        this.infoForm.noDeclare = ''
      }
    }
  },
  computed: {
    onlyEdit: function () {
      return this.infoStatus === 'edit'
    },
    onlyAdd: function () {
      return this.infoStatus === 'add'
    },
    infoHasChange: function () {
      for (let key in this.infoForm) {
        if (this.infoForm[key] !== this.infoItem[key]) {
          return true
        }
      }
      return false
    },
    gMarkForE: function () {
      if (this.infoForm.gMark === 'E' && this.infoForm.oid) {
        return true
      } else {
        return false
      }
    },
    modelDescFormStr: function () {
      if (JSON.stringify(this.modelDescForm) !== '{}' && this.modelDescList.length > 0) {
        let result = ''
        this.modelDescList.map((item, index) => {
          if (index === 0) {
            result += this.modelDescForm.element + '|'
          } else if (index === 1) {
            result += this.modelDescForm.element_enjoy + '|'
          } else {
            result += this.modelDescForm['element' + index] + '|'
          }
        })
        for (let i = 0; result.length; i++) {
          if (result[result.length - 1] === '|') {
            result = result.slice(0, result.length - 1)
          } else {
            break
          }
        }
        return result
      } else {
        return ''
      }
    }
  },
  created () {
    this.initDropDown()
  },
  methods: {
    fetchData: api.getErpGoodsTenList,
    deleteData: api.deleteErpGoodsTenByList,
    chooseData: api.getChooseData,
    changeCheckData: api.changeCheck,
    showModelDescDialog () {
      if (!this.infoForm.gdecd.length === 10) {
        this.$message({
          type: 'warning',
          message: '请先输入10位商品编码'
        })
      }
      let normGdsSpcfModelDescList = this.infoForm.normGdsSpcfModelDesc.split('|')
      getSelectByCodeTs(this.infoForm.gdecd).then(res => {
        if (res.data) {
          this.modelDescList = res.data
          this.modelDescList.map((item, index) => {
            let indexVal = normGdsSpcfModelDescList[index] || ''
            if (index === 0) {
              this.$set(this.modelDescForm, 'element', indexVal)
              if (item.elementNull === '1') {
                this.$set(this.rules2, 'element', { required: true, message: '此项不能为空', trigger: 'change' })
              }
            } else if (index === 1) {
              this.$set(this.modelDescForm, 'element_enjoy', indexVal)
              if (item.elementNull === '1') {
                this.$set(this.rules2, 'element_enjoy', { required: true, message: '此项不能为空', trigger: 'change' })
              }
            } else {
              this.$set(this.modelDescForm, 'element' + index, indexVal)
              if (item.elementNull === '1') {
                this.$set(this.rules2, 'element' + index, { required: true, message: '此项不能为空', trigger: 'blur' })
              }
            }
          })
          this.dialogModelDescVisible = true
        }
      })
    },
    initDropDown () {
      const query = 'codCusCurr,codCusCountry,codCusUnit,codCusLevymode'
      commonApi.getDataSource(query).then(res => {
        if (res.data) {
          this.optionData.codCusCurr = res.data.codCusCurr || []
          this.optionData.codCusCountry = res.data.codCusCountry || []
          this.optionData.codCusUnit = res.data.codCusUnit || []
          this.optionData.codCusLevymode = res.data.codCusLevymode || []
        }
      })
      const query1 = 'G_MARK,ADJMTR_MARK,ELEMENT,ELEMENT_ENJOY'
      commonApi.getDictionary(query1).then(res => {
        if (res.data) {
          this.gMarkOptions = res.data['G_MARK']
          this.adjmtrMarkOptions = res.data['ADJMTR_MARK']
          if (res.data['ELEMENT']) {
            this.elementList = res.data['ELEMENT']
          }
          if (res.data['ELEMENT_ENJOY']) {
            this.elementEnjoyList = res.data['ELEMENT_ENJOY']
          }
        }
      })
    },
    getData () {
      this.$refs.tableCard.query()
    },
    getInfo (id) {
      if (id) {
        api.viewErpGoodsTen(id).then(res => {
          if (res.data) {
            for (let key in this.infoForm) {
              if (res.data[key] === null || res.data[key] === undefined) {
                this.infoForm[key] = ''
              } else {
                this.infoForm[key] = res.data[key]
              }
            }
            this.noDeclareBind = this.infoForm.noDeclare === '1'
            this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
          }
        })
      }
    },
    showGdecdDialog () {
      if (this.infoForm.gdecd.length >= 4 && this.infoForm.gdecd.length <= 10) {
        this.chooseQuery.codeTS = this.infoForm.gdecd
        api.getChooseData(this.chooseQuery).then(res => {
          if (res.data.length === 1) {
            this.chooseItem = res.data[0]
            this.handleConfirmGdecd()
          } else if (res.data.length > 1) {
            this.gdecdDialog = true
            this.$nextTick(() => {
              this.$refs.chooseTableCard.query()
            })
          } else {
            this.$message({
              message: '商品编码输入有误！',
              type: 'warning'
            })
          }
        })
      }
    },
    handleGdecdBlur () {
      if (this.infoForm.gdecd.length === 10) {
        this.chooseQuery.codeTS = this.infoForm.gdecd
        api.getChooseData(this.chooseQuery).then(res => {
          if (res.data.length === 1) {
            this.chooseItem = res.data[0]
            this.handleConfirmGdecd()
          } else if (res.data.length === 0) {
            this.$message({
              message: '未找到商品信息！',
              type: 'warning'
            })
          }
        })
      }
    },
    upLoadCallback () {
      this.dialogImport = false
      this.getData()
    },
    handleImport () {
      this.dialogImport = true
    },
    handleAsyncImport () {
      this.visibleUploadDialogOfTask = true
    },
    handleAdd () {
      this.infoStatus = 'add'
      for (let key in this.infoForm) {
        this.infoForm[key] = ''
      }
      this.infoForm.gMark = 'I'
    },
    updateErpGoodsTen () {
      api.updateErpGoodsTen(this.infoForm).then(res => {
        this.$message({
          message: '保存成功',
          type: 'success'
        })
        this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
        this.getData()
      })
    },
    addErpGoodsTen () {
      api.addErpGoodsTen(this.infoForm).then(res => {
        this.$message({
          message: '保存成功',
          type: 'success'
        })
        this.infoStatus = 'edit'
        this.infoItem = JSON.parse(JSON.stringify(this.infoForm))
        this.getData()
      })
    },
    // 规范申报确认
    setModelDesc () {
      this.$refs.modelDescForm.validate((valid) => {
        if (valid) {
          let list = []
          for (let key in this.modelDescForm) {
            if (this.modelDescForm[key]) {
              list.push(this.modelDescForm[key])
            }
          }
          this.infoForm.normGdsSpcfModelDesc = this.modelDescFormStr
          this.dialogModelDescVisible = false
        }
      })
    },
    handleModelDescOpended () {
      this.$nextTick(function () {
        this.$refs.modelDescForm.clearValidate()
      })
    },
    handleSave () {
      if (this.infoHasChange) {
        this.$refs.infoForm.validate((valid) => {
          if (valid) {
            if (this.infoForm.noDeclare) {
              this.infoForm.noDeclare = '1'
            }
            if (this.infoForm.oid && this.infoForm.oid !== '') {
              this.updateErpGoodsTen()
            } else {
              this.addErpGoodsTen()
            }
          } else {
            console.log('error submit!!')
            return false
          }
        })
        clearTimeout(this.__stoId)
        this.__stoId = setTimeout(() => {
          this.$refs.infoForm.clearValidate()
        }, 3000)
      }
    },
    handleChangeCheck () {
      this.changeCheckDialog = true
    },
    handleRowClick (row, event, column) {
      this.getInfo(row.oid)
    },
    // 自动更新企业物料
    handleUpdateGds () {
      this.$message({
        message: '开始更新企业原始资料.....',
        type: 'info',
        duration: 2000
      })
      this.loading = true
      api.updateGdsToErpPre(this.infoForm).then(res => {
        this.loading = false
        this.$message({
          message: '更新企业原始资料',
          type: 'success'
        })
      })
    },
    // 规范申报检查
    handleCheckGdsSpcfModelDesc () {
      if (this.infoForm.normGdsSpcfModelDesc === '' || this.infoForm.normGdsSpcfModelDesc == null) {
        this.$message({
          message: '规范申报不能为空！',
          type: 'warning'
        })
      } else if (this.infoForm.gdecd === '' || this.infoForm.gdecd == null) {
        this.$message({
          message: '商品编码不能为空！',
          type: 'warning'
        })
      } else {
        let data = {
          element: this.infoForm.normGdsSpcfModelDesc,
          codeTs: this.infoForm.gdecd
        }
        api.checkGdsSpcfModelDesc(data).then(res => {
          if (res.code === 1) {
            this.$message({
              type: 'success',
              message: '符合规范'
            })
            this.searchForm()
          } else {
            this.$message({
              dangerouslyUseHTMLString: true,
              type: 'warning',
              message: res.message
            })
          }
        })
      }
    },
    // 导出归并后商品
    handleExportTenExcel () {
      this.exportExcelloading = true
      let obj = this.$refs.tableCard.$refs.dynamicForm.formData
      let newObj = {}
      for (let item in obj) {
        if (obj[item]) {
          if (item === 'inputDate') {
            newObj['inputDateStart'] = obj['inputDate'][0]
            newObj['inputDateEnd'] = obj['inputDate'][1]
          } else {
            newObj[item] = obj[item]
          }
        }
      }
      api.exportTenExcel(newObj).then(res => {
        if (res) {
          this.exportExcelloading = false
          this.$message.success('导出完成')
        }
      }).catch(e => {
        this.exportExcelloading = false
      })
    },
    handleChangeBefore (row, next, oldRow) {
      if (this.infoHasChange && oldRow) {
        this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        })
          .then(() => {
            this.handleSave()
          })
          .catch(() => {
            if (this.infoStatus === 'add') {
              this.infoStatus = 'edit'
            }
            next()
          })
      } else {
        next()
      }
    },
    handleConfirmGdecd () {
      this.gdecdDialog = false
      this.infoForm.gdecd = this.chooseItem.codeTS
      this.infoForm.gdsNm = this.chooseItem.gName
      this.infoForm.lawfUnitcd = this.chooseItem.unit1
      this.infoForm.secdLawfUnitcd = this.chooseItem.unit2
      this.$refs.infoForm.clearValidate()
    },
    handleBackGdecd () {
      this.gdecdDialog = false
    },
    handleBackIndex () {
      this.changeCheckDialog = false
    },
    handleExportExcel () {
      api.exportChangeExcel()
    },
    handleChooseRowClick (row) {
      if (row) {
        this.chooseItem = row
      }
    },
    handleUpdateLawUnit () {
      api.updateLawfUnitcd().then(res => {
        this.$message.success(res.data || '更新完成')
        this.$refs.changeCheckTableCard.query()
      })
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleImportDone () {
      this.$alert('操作已加入后台处理队列中...请在右侧后台任务列表中查看处理结果!')
    },
  },
}
</script>
<style lang="scss" scoped>>
.tip-tag {
  max-width: 100%!important;
  white-space: normal!important;
  height: auto!important;
  font-size: 14px;
}
.table-form {
  border: 1px solid #999;
}
.table-form .thead-row {
  background-color: #eee;
}
.table-form span {
  line-height: 32px;
  display: block;
  text-align: center;
}
</style>
