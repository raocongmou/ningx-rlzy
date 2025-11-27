<template>
  <the-page style="position: relative;">
    <table-card
      v-show="!infoVisible"
      ref="tableCard"
      id="tableCard"
      v-loading="loading"
      class="x-table-card--normal pl-10"
      border
      stripe
      showSelection
      no-auto-load
      size="small"
      :extraParam="tableQuery"
      :extraBtns="btnGroup"
      labelWidth="96px"
      v-model="list"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleRowClick"
      :selectableFn="selectableFn"
      btnGroup="refresh,search,delete"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      :form="searchform"
      :deleteList="deleteData"
      :getList="fetchData">
      <span slot="header">{{ titleText }}</span>
    </table-card>
    <div class="info-box" v-if="infoVisible">
      <div class="btn-group">
        <el-button @click="handBack" size="mini" icon="el-icon-back" v-if="!$route.query.id">返回</el-button>
        <el-button @click="handleSave" type="primary" v-if="saveFlag"
                   size="mini">暂存
        </el-button>
      </div>
      <el-tabs type="border-card" v-model="activeTabName" @tab-click="handleTabClick">
        <el-tab-pane name="message" label="表头信息">
          <keep-alive>
            <message-bill v-show="activeTabName === 'message'" :seqNo="seqNo" v-model="docType" @formSave="handleFormSave"
                          :activeTabName="activeTabName" ref="msgBill" :isGernalTrade="isGernalTrade"
                          :docTypecd="docTypecd" :iEFlag="iEFlag" :oid="oid" :docType="docType"></message-bill>
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane name="internal" v-if="isView" label="内部通知">
          <keep-alive>
            <internal-tab v-if="activeTabName === 'internal'" @handleCkType="handleCheckTypeChange" :headId="oid"
                          :isGernalTrade="isGernalTrade" :checkType="checkType"
                          :docType="docType" :supvModecd="supvModecd" :mtpckEndprdMarkcd="mtpckEndprdMarkcd"
                          :docTypecd="docTypecd" :emNo="emNo" :orgFlag="orgFlag" :seqNo="seqNo" :isauditing="isauditing"
                          :iEFlag="iEFlag" :isReviewEdit="isReviewEdit" @save-internalTab="saveInternalTab"></internal-tab>
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane name="bigBill" v-if="isView" label="大清单">
          <keep-alive>
            <big-bill v-if="activeTabName === 'bigBill'" :isGernalTrade="isGernalTrade" :seqNo="seqNo"
                      :docType="docType"></big-bill>
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane name="entry" v-if="isView" label="报关数据">
          <keep-alive>
            <entry-table v-if="activeTabName === 'entry'" :isGernalTrade="isGernalTrade" :docTypecd="docTypecd"
                         :seqNo="seqNo" :iEFlag="iEFlag" :docType="docType"></entry-table>
          </keep-alive>
        </el-tab-pane>
        <el-tab-pane name="declare" v-if="isView&&isGernalTrade" label="单证管理">
          <keep-alive>
            <declare-tab v-if="activeTabName === 'declare'" @handleCkType="handleCheckTypeChange" :headId="oid"
                          :isGernalTrade="isGernalTrade" :checkType="checkType"
                          :docType="docType" :supvModecd="supvModecd" :mtpckEndprdMarkcd="mtpckEndprdMarkcd"
                          :docTypecd="docTypecd" :emNo="emNo" :orgFlag="orgFlag" :seqNo="seqNo" :isauditing="isauditing"
                          :iEFlag="iEFlag"></declare-tab>
          </keep-alive>
        </el-tab-pane>
      </el-tabs>
    </div>
    <el-dialog title="初始值模板选择" :visible.sync="dialogTemplateVisible">
      <div class="templateV-box">
        <div>
          <el-button type="primary" @click="handleTemplateSave" size="mini">暂存</el-button>
          <el-button type="primary" @click="dialogTemplateVisible = false" size="mini">返回</el-button>
          <el-checkbox style="float: right;padding-top:12px;" v-model="isInitialValue">是否默认初始值</el-checkbox>
        </div>
        <table-card
          ref="tableTemplate"
          class="noBox"
          style="width: 100%"
          border
          stripe
          size="small"
          v-model="templateList"
          noAutoLoad
          :extraParam="templateQuery"
          @row-click="handleTemplateRowClick"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          :actionColumns="actionColumns"
          :columns="templateColumns"
          @action="handleActions"
          height="auto"
          :getList="fetchDataTemplate">
        </table-card>
      </div>
    </el-dialog>
    <el-dialog title="数据导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                @upLoadCallback="getData"
                accept=".xls,.xlsx"
                :uploadAction="uploadAction"
                :data="uploadParams"
                drag
                placeholder="只能上传xls、xlsx文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="复核商品列表" :visible.sync="dialogCkListVisiable" width="900px">
      <table-card
        ref="ckTableCard"
        class="noBox"
        border
        stripe
        size="small"
        :extraParam="ckDialogQuery"
        noAutoLoad
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :columns="ckData.ckColumns"
        height="auto"
        :getList="ckFetchData">
      </table-card>
    </el-dialog>
    <el-dialog title="内部通知自定义" :visible.sync="dialogCustom" width="900px">
      <el-form ref="customForm">
        <el-collapse accordion>
          <el-collapse-item title="生成核注清单自定义设置">
            <el-checkbox-group class="cklabelw123" v-model="mergeSplitFileds">
              <el-checkbox v-for="item in custom1" :disabled="item.disabled" :key="item.id" :label="item.name">{{
                item.label }}
              </el-checkbox>
            </el-checkbox-group>
            <div class="btns-div">
              <el-button @click="recovery('mergeSplit')" type="primary" size="mini">恢复默认设置</el-button>
              <el-button @click="setCustom('mergeSplit')" type="primary" size="mini">确认</el-button>
            </div>
          </el-collapse-item>
          <el-collapse-item title="内部通知单默认设置">
            <el-form ref="customForm">
              <!-- <el-checkbox v-model="internalDefalut" label="使用自定义默认设置"></el-checkbox> -->
              <el-row>
                <el-col :span="8">
                  <el-form-item label="原产地区" label-width="100px">
                    <x-filter-select v-model.trim="customForm.origPlaceCode" size="mini"
                                     :list="optionDataSource.codCusWorldFirstDistrict"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item v-if="iEFlag === 'I'" prop="originCountry" ref="originCountry" label="原产国"
                                label-width="100px">
                    <x-filter-select size="mini" v-model="customForm.originCountry"
                                     :list="optionDataSource.codCusCountry"></x-filter-select>
                  </el-form-item>
                  <el-form-item v-else label="原产国" ref="destinationCountry" prop="destinationCountry"
                                label-width="100px">
                    <x-filter-select size="mini" v-model="customForm.destinationCountry"
                                     :list="optionDataSource.codCusCountry"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item v-if="iEFlag === 'I'" label="最终目的国" ref="destinationCountry" prop="destinationCountry"
                                label-width="100px">
                    <x-filter-select size="mini" v-model="customForm.destinationCountry"
                                     :list="optionDataSource.codCusCountry"></x-filter-select>
                  </el-form-item>
                  <el-form-item v-else label="最终目的国" label-width="100px" ref="originCountry" prop="originCountry">
                    <x-filter-select size="mini" v-model="customForm.originCountry"
                                     :list="optionDataSource.codCusCountry"></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item :label="iEFlag === 'I'?'境内目的地':'境内货源地'" label-width="100px" prop="districtCode">
                    <x-filter-select size="mini" v-model="customForm.districtCode"
                                     :list="optionDataSource.codCusDistrictrel"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="币制" label-width="100px" prop="dclCurrcd" ref="dclCurrcd">
                    <x-filter-select size="mini" v-model.trim="customForm.dclCurrcd"
                                     :list="optionDataSource.codCusCurr"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="征免方式" label-width="100px" prop="lvyrlfModecd">
                    <x-filter-select size="mini" v-model="customForm.lvyrlfModecd"
                                     :list="optionDataSource.codCusLevymode"></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item label="目的地代码" prop="destCode" label-width="100px">
                    <x-filter-select size="mini" v-model="customForm.destCode"
                                     :list="optionDataSource.codCusChinaregionalism"></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <div class="btns-div">
                <el-button @click="recovery('internal')" type="primary" size="mini">恢复默认设置</el-button>
                <el-button @click="setCustom('internal')" type="primary" size="mini">确认</el-button>
              </div>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="内部通知单导入设置">
            <el-radio v-model="useTypeInternal" label="0">使用默认导入格式</el-radio>
            <el-radio v-model="useTypeInternal" label="1">使用自定义导入格式</el-radio>
            <ul class="ckList cklabelw143">
              <li v-for="item in custom2" :key="item.id">{{ item.label }}<span v-if="item.required" class="red">*</span>
              </li>
            </ul>
            <p class="tip-p">
              当表头中的“归并方式”等于“人工归并时”，“报关单份数”、“报关单序号”两列为必填项。
            </p>
            <div class="btns-div">
              <el-button type="primary" @click="setCustom('internalImport')" size="mini">确认</el-button>
            </div>
          </el-collapse-item>
          <el-collapse-item title="进口资料导入设置">
            <el-radio v-model="useTypeMain" label="0">使用默认导入格式</el-radio>
            <el-radio v-model="useTypeMain" label="1">使用自定义导入格式</el-radio>
            <ul class="ckList cklabelw143">
              <li v-for="item in custom3" :key="item.id">{{ item.label }}<span v-if="item.required" class="red">*</span>
              </li>
            </ul>
            <p class="tip-p">
              “模板编号”若不为空时，则根据导入模板中相关的信息。<br>
              当表头中的“归并方式”等于“人工归并时”，“报关单份数”、“报关单序号”两列为必填项。
            </p>
            <div class="btns-div">
              <el-button type="primary" @click="setCustom('mainImport')" size="mini">确认</el-button>
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-form>
    </el-dialog>
    <dialog-review-setting-start-list
      :reviewrType="iEFlag === 'I'?'5':'6'"
      :visible.sync="dialogReviewSettingVisible"
      @save="handleReviewSubmit"
    />
  </the-page>
</template>
<script>
import MessageBill from '@/views/sas/components/MessageBill'
import InternalTab from '@/views/sas/components/InternalTab'
import BigBill from '@/views/sas/components/BigBill'
import EntryTable from '@/views/sas/components/EntryTable'
import DeclareTab from '@/views/sas/components/DeclareTab'
import * as api from '@/api/sas/docHead'
import * as mergeSplitApi from '@/api/sas/docMergeSplitController'
import * as packageListApi from '@/api/sas/docPackageListSet'
import * as importApi from '@/api/sas/docImport'
import { getPackageList } from '@/api/sas/docPackage'
import {
  getSasDocConfigList,
  selectSasDocConfig,
  addSasDocConfigList,
  updateSasDocConfigList
} from '@/api/sas/docHeadSet'
import { getEmlNoList, getDataSource, getDictionary } from '@/api/common'
import oriData from '@/views/sas/components/imExData'
import ckData from '@/views/sas/components/data'
import UploadAttach from '@/components/UploadAttach'
import { referralReview } from '@/api/sas/reviewFlow'
import { getReviewrSettingTypeList } from '@/api/sas/reviewSetting'
import DialogReviewSettingStartList from '@/views/entry/EntryList/DialogReviewSettingStartList'

export default {
  components: {
    MessageBill,
    InternalTab,
    BigBill,
    EntryTable,
    DeclareTab,
    UploadAttach,
    DialogReviewSettingStartList
  },
  props: {
    docTypecd: {
      type: String,
      default: ''
    },
    iEFlag: {
      type: String,
      default: ''
    },
    supvModecd: {
      type: String,
      default: ''
    }
  },
  data () {
    const h = this.$createElement
    return {
      oriData,
      ckData,
      loading: false,
      dialogImport: false,
      dialogCustom: false,
      activeTabName: 'message',
      uploadAction: process.env.VUE_APP_BASE_API + '/sas/sasDocHead/importExcel',
      infoVisible: false,
      dialogCkListVisiable: false,
      dialogTemplateVisible: false,
      dialogReviewSettingVisible: false,
      isInitialValue: false,
      isauditing: '', // 审批状态
      checkType: '', // 复核状态
      reviewrFlag: false,
      codCusWorldFirstDistrict: [], // 原产国地区
      tableNames:
        'codCusWorldFirstDistrict,codCusUnit,codCusDistrictrel,codStdContaParam,codCusCountry,codCusCountry,codCusCurr,codCusLevymode,codCusUserto,codCusPackingtype,codCusChinaregionalism',
      dictionaryValue: 'LCL_FLAG,BRAND,THREEC',
      optionDataSource: {},
      optionDictionary: {},
      msgForm: {},
      searchform: [],
      tableQuery: {
        iEFlag: this.iEFlag,
        docTypecd: this.docTypecd,
      },
      uploadParams: {
        iEFlag: this.iEFlag,
        docTypecd: this.docTypecd,
        supvModecd: this.supvModecd
      },
      ckDialogQuery: {
        seqNo: ''
      },
      templateOid: '',
      templateList: [],
      templateItem: {},
      templateQuery: {
        iEType: this.iEFlag,
        docTypecd: this.docTypecd,
      },
      list: [],
      docType: 'view',
      emNo: '',
      oid: '',
      orgFlag: '',
      seqNo: '',
      isReviewEdit: '',
      templateColumns: [
        { prop: 'decDemoNo', label: '模板名称' },
        { prop: 'partnerName', label: '发货单位名称' },
        { prop: 'impexpPortNm', label: '进出口岸' },
        { prop: 'dclPlcCusNm', label: '主管海关' },
      ],
      actionColumns: [
        { key: 'view', label: '查阅' },
      ],
      columns: [
        {
          prop: 'putrecNo',
          label: '账册编号',
          minWidth: '110px'
        },
        {
          prop: 'decDocNo',
          label: '资料编号',
          minWidth: '100px'
        },
        {
          prop: 'iEDate',
          label: '进出口日期',
          minWidth: '136px'
        },
        {
          prop: 'dDate',
          label: '申报日期',
          minWidth: '136px'
        },
        {
          prop: 'supvModeNm',
          label: '监管方式',
          minWidth: '120px'
        },
        {
          prop: 'tradeAreaNm',
          label: '贸易国(地区)',
          width: '120px',
          showOverflowTooltip: true
        },
        {
          prop: 'decTime',
          label: '录入日期',
          minWidth: '136px'
        },
        {
          prop: 'isauditingNm',
          label: '已审核',
          minWidth: '110px',
          align: 'center'
        },
        {
          prop: 'checkTypeNm',
          label: '复核状态',
          minWidth: '110px',
          align: 'center',
          formatter: (row, column, cellValue, index) => {
            const self = this
            if (row.checkType === '2') {
              return h('a', {
                class: 'ckLink',
                on: {
                  click: function () {
                    self.ckDialogQuery.seqNo = row.seqNo
                    self.dialogCkListVisiable = true
                    self.$nextTick(function () {
                      self.$refs.ckTableCard.query()
                    })
                  }
                },
              }, cellValue)
            } else {
              return h('span', cellValue)
            }
          }
        },
        {
          prop: 'checkPer',
          label: '复核人',
          minWidth: '110px',
          align: 'center',
          formatter: (row, column, cellValue, index) => {
            if (cellValue && row.checkPerId) {
              return `${cellValue} / ${row.checkPerId}`
            } else {
              return ''
            }
          }
        },
        {
          prop: 'checkDate',
          label: '复核时间',
          minWidth: '136px'
        },
      ],
      // 归并拆分自定义多选
      mergeSplitFileds: [
        'gdecd', 'gdsNm', 'dclCurrcd', 'dclUnitcd', 'originCountry', 'destinationCountry'
      ],
      moreFiledCollpase: '',
      mergeSplitDefalut: false,
      internalDefalut: false,
      useTypeInternal: '0',
      useTypeMain: '0',
      customExportlist: ['handleGdsMtnoBlur', 'lvyrlfModecd', 'originCountry', 'destinationCountry', 'districtCode', 'destCode', 'wrapType'],
      customExportlist2: ['decDocNo', 'agentCode', 'orgFlag', 'handleGdsMtnoBlur', 'lvyrlfModecd', 'originCountry', 'destinationCountry',
        'districtCode', 'destCode', 'wrapType'],
      custom1: [
        {
          label: '商品编码',
          name: 'gdecd',
          disabled: true
        },
        {
          label: '商品名称',
          name: 'gdsNm',
          disabled: true
        },
        {
          label: '币制',
          name: 'dclCurrcd',
          disabled: true
        },
        {
          label: '申报计量单位',
          name: 'dclUnitcd',
          disabled: true
        },
        {
          label: '原产国',
          name: 'originCountry',
          disabled: true
        },
        {
          label: '最终目的国',
          name: 'destinationCountry',
          disabled: true
        },
        {
          label: '检验检疫编码',
          name: 'ciqCode'
        },
        {
          label: '品牌',
          name: 'brand'
        },
        {
          label: '3C',
          name: 'threec'
        },
        {
          label: '原始发票号',
          name: 'overseasCode'
        },
        {
          label: '订单编号',
          name: 'entPoNo'
        },
        // {
        //   label: '规范申报规格申报',
        //   name: 'dclUprcAmt'
        // },
        {
          label: '原产地区',
          name: 'origPlaceCode'
        },
        {
          label: '柜号',
          name: 'containerId'
        },
        {
          label: '境内目的地',
          name: 'districtCode',
          iEFlag: 'I'
        },
        {
          label: '目的地代码',
          name: 'destCode',
          iEFlag: 'I'
        },
        {
          label: '原始料号',
          name: 'gdsMtno'
        }
      ],
      customForm: {
        origPlaceCode: '',
        originCountry: '',
        destinationCountry: '',
        districtCode: '',
        dclCurrcd: '',
        lvyrlfModecd: '',
        destCode: ''
      },
      custom2: [
        {
          label: '报关单份数',
          id: 'decNum',
          required: this.orgFlag === '2'
        },
        {
          label: '报关单序号',
          id: 'decListItemNo',
          required: this.orgFlag === '2'
        },
        {
          label: '原始料号',
          id: 'handleGdsMtnoBlur',
          required: true
        },
        {
          label: '原产国',
          id: 'originCountry',
          required: true
        },
        {
          label: '最终目的国',
          id: 'destinationCountry',
          required: true
        },
      ],
      custom3: [
        {
          label: '资料编号',
          id: 'decDocNo',
          required: true
        },
        {
          label: '账册编号',
          id: 'putrecNo',
          required: true
        },
        {
          label: '监管方式',
          id: 'supvModecd',
          required: true
        },
        {
          label: '归并方式',
          required: true,
          id: 'orgFlag'
        },
        {
          label: '报关单份数',
          id: 'decNum',
          required: this.orgFlag === '2'
        },
        {
          label: '报关单序号',
          id: 'decListItemNo',
          required: this.orgFlag === '2'
        },
        {
          label: '原始料号',
          required: true,
          id: 'handleGdsMtnoBlur'
        },
        {
          label: '原产国',
          id: 'originCountry',
          required: true
        },
        {
          label: '最终目的国',
          id: 'destinationCountry',
          required: true
        }
      ]
    }
  },
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.$nextTick(() => {
          let currRow = this.$refs.tableCard.getCurrentRow()
          this.setParams(currRow)
        })
      } else {
        this.oid = ''
        this.seqNo = ''
        this.orgFlag = ''
        this.isauditing = ''
        this.emNo = ''
        this.checkType = ''
        this.mtpckEndprdMarkcd = ''
        if (this.supvModecd !== '0110') {
        }
      }
    },
    templateList: function (v) {
      if (v.length > 0) {
        this.templateItem = v[0]
      } else {
        this.templateItem = {}
      }
    },
    dialogCustom: function (v) {
      if (v) {
        let data = {
          docTypecd: this.docTypecd,
          supvModecd: this.supvModecd,
          iEFlag: this.iEFlag
        }
        mergeSplitApi.getDocMergeSplitList(data).then(res => {
          this.mergeSplitFileds = []
          res.data.forEach(item => {
            this.mergeSplitFileds.push(item.columnName)
          })
        })
        packageListApi.getDocPackageListSet(data).then(res => {
          let dataForm = {}
          res.data.forEach(item => {
            if (this.customForm[item.columnName] !== undefined) {
              dataForm[item.columnName] = item.columnValue
            }
          })
          for (let key in this.customForm) {
            if (dataForm[key] !== undefined) {
              this.customForm[key] = dataForm[key]
            } else {
              this.customForm[key] = ''
            }
          }
        })
        let data1 = {
          ...data,
          importType: '2'
        }
        let data2 = {
          ...data,
          importType: '1'
        }
        importApi.getDocImportList(data1).then(res => {
          this.useTypeInternal = res.data || '0'
        }).catch(e => {
          this.useTypeInternal = '0'
        })
        importApi.getDocImportList(data2).then(res => {
          this.useTypeMain = res.data || '0'
        }).catch(e => {
          this.useTypeMain = '0'
        })
      }
    },
  },
  computed: {
    isView: function () {
      return this.docType !== 'add'
    },
    tabVisible: function () {
      return this.oid !== ''
    },
    titleText: function () {
      let txt1 = this.docTypecd === '1' ? '账册' : '手册'
      let txt2 = this.iEFlag === 'I' ? '进口' : '出口'
      let txt3 = this.supvModecd === '0110' ? '(一般贸易)' : ''
      return txt1 + txt2 + '资料' + txt3
    },
    // 是否一般贸易
    isGernalTrade: function () {
      return this.supvModecd === '0110'
    },
    btnGroup: function () {
      let arr = [
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit-outline' },
        { key: 'Copy', label: '复制', type: 'primary', icon: 'el-icon-document-copy' },
        { key: 'Template', label: '初始值模板', type: 'primary' },
        { key: 'Review', label: '提转复核', type: 'danger', disabled: false },
        { key: 'Import', label: '导入', type: 'primary', disabled: false },
        { key: 'Custom', label: '内部通知自定义', type: 'primary' },
      ]
      if (!this.reviewrFlag) {
        arr = arr.filter(item => {
          return item.key !== 'Review'
        })
      }
      return arr
    },
    saveFlag: function () {
      const flag = this.docType !== 'view' && this.activeTabName === 'message' && (this.$route.query.id !== null || (this.checkType !== '1' && this.checkType !== '2'))
      return flag
    }
  },
  methods: {
    saveInternalTab () {
      console.log('saveInternalTab', this.$refs.msgBill)
      this.$refs.msgBill.billTablecardGet()
      // this.$refs.msgBill.save()
    },
    fetchData: api.getSasDocHeadList,
    deleteData: api.deleteSasDocHeadByList,
    ckFetchData: getPackageList,
    getData () {
      this.$refs.tableCard.query()
    },
    handleAdd () {
      this.oid = ''
      this.checkType = ''
      this.docType = 'add'
      this.infoVisible = true
    },
    setParams (data) {
      this.oid = data.oid
      this.seqNo = data.seqNo
      this.orgFlag = data.orgFlag
      this.isauditing = data.isauditing
      this.emNo = data.putrecNo
      this.checkType = data.checkType
      this.mtpckEndprdMarkcd = data.mtpckEndprdMarkcd
      if (this.supvModecd !== '0110') {
      }
    },
    checkReviewSetting () {
      // 获取复核类型设定
      let params = {
        reviewrType: this.iEFlag === 'I' ? '5' : '6',
        status: 'A', // 启用状态
      }
      getReviewrSettingTypeList(params).then(res => {
        if (res.code !== 0 && res.total > 0) {
          this.reviewrFlag = true
        } else {
          this.reviewrFlag = false
        }
      }).catch(e => {
        this.reviewrFlag = false
      })
    },
    wactchOid (v) {
      if (v) {
        this.docType = 'edit'
      }
    },
    handleView () {
      if (this.oid !== '') {
        this.docType = 'view'
        this.infoVisible = true
      } else {
        this.$message({
          message: '请选择一条记录',
          type: 'warning'
        })
      }
    },
    handleEdit () {
      if (this.oid !== '') {
        this.docType = 'edit'
        this.infoVisible = true
      } else {
        this.$message({
          message: '请选择一条记录',
          type: 'warning'
        })
      }
    },
    handleSave () {
      this.$refs.msgBill.save()
    },
    handleTemplate () {
      selectSasDocConfig(this.templateQuery).then(res => {
        if (res.data) {
          this.templateOid = res.data.oid
          this.isInitialValue = res.data.demoType === '1'
        } else {
          this.isInitialValue = false
        }
      })
      this.dialogTemplateVisible = true
      this.$nextTick(function () {
        this.$refs.tableTemplate.query()
      })
    },
    fetchDataTemplate: getSasDocConfigList,
    handleTemplateSave () {
      let params = {
        decDemoNo: this.templateItem.decDemoNo,
        demoType: this.isInitialValue ? '1' : '0',
        docTypecd: this.docTypecd,
        iEType: this.iEFlag,
        oid: this.templateOid,
        supvModecd: this.supvModecd
      }
      if (this.templateOid === '') {
        addSasDocConfigList(params).then(res => {
          this.$message({
            type: 'success',
            message: '暂存成功'
          })
          this.dialogTemplateVisible = false
        })
      } else {
        updateSasDocConfigList(params).then(res => {
          this.$message({
            type: 'success',
            message: '暂存成功'
          })
          this.dialogTemplateVisible = false
        })
      }
    },
    handleImport () {
      this.dialogImport = true
    },
    handleActions (key, row) {
      if (key === 'view') {
        let path01 = this.docTypecd === '1' ? 'accountBook' : 'handBook'
        let path02 = this.iEFlag === 'I' ? 'initalTemplateImport' : 'initalTemplateExport'
        this.$router.push({ path: `/${path01}/${path02}`, query: { viewOid: row.oid, name: row.decDemoNo } }, () => {
          this.dialogTemplateVisible = false
        })
      }
    },
    handleRowClick (row) {
      this.setParams(row)
    },
    selectableFn (row) {
      return (row.checkType !== '1' && row.checkType !== '2')
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleTabClick (d) {
      this.activeTabName = d.name
      if (d.name === 'message') {
        this.$nextTick(function () {
          this.$refs.msgBill.checkBodyData()
        })
      }
    },
    handBack () {
      this.docType = ''
      this.infoVisible = false
      this.activeTabName = 'message'
      this.getData()
    },
    handleCopy () {
      this.$prompt('请输入资料编号', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      }).then(({ value }) => {
        let data = {
          oid: this.oid,
          decDocNo: value
        }
        api.copySasDocHead(data).then(res => {
          this.$message({
            type: 'success',
            message: '复制成功'
          })
          this.$refs.tableCard.query()
        })
      })
    },
    // 监听表头保存成功
    handleFormSave (resData) {
      this.setParams(resData)
    },
    handleCheckTypeChange (v) {
      this.checkType = v
    },
    handleTemplateRowClick (row) {
      this.templateItem = row
    },
    handleReviewSubmit (row, done) {
      const currentRow = this.$refs.tableCard.getCurrentRow()
      referralReview({
        billNo: currentRow.decDocNo, // 业务单编号(资料编号)
        billOid: currentRow.oid, // 业务单OID
        decDate: currentRow.createTime, // 录入日期
        decName: currentRow.createName, // 申请人名称
        decUserid: currentRow.createBy, // 申请人ID
        parentoid: row.oid, // 流程oid
        reviewrType: currentRow.iEFlag === 'I' ? '5' : '6', // 复核类型
      }).then(() => {
        done()
        this.$message.success('提转复核成功!')
        this.$refs.tableCard.query()
      }).catch(() => {
        done(true)
      })
    },
    // 复核
    handleReview () {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row) {
        if (row.checkType === '1' || row.checkType === '2') {
          this.$message.warning('该数据复核状态不允许提转复核！')
        } else {
          const loading = this.$loading({
            target: document.getElementById('tableCard'),
            text: '正在检查数据...'
          })
          api.setReview(this.seqNo).then(res => {
            if (res.code === 1) {
              loading.close()
              this.dialogReviewSettingVisible = true
            } else {
              loading.close()
            }
          }).catch(e => {
            loading.close()
          })
        }
      } else {
        this.$message({
          message: '请选择一条数据',
          type: 'warning'
        })
      }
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
    // 获取查询字段的下拉数据
    getSearchOptions () {
      if (!this.isGernalTrade) {
        this.searchform = this.copyArray(oriData.form)
        this.searchform[3].label = this.iEFlag === 'I' ? '境外发货人' : '境外收货人'
      } else {
        this.searchform = this.copyArray(oriData.gtForm)
        this.searchform[1].label = this.iEFlag === 'I' ? '境外发货人' : '境外收货人'
      }
      let params = {
        docTypecd: this.docTypecd,
        iEFlag: this.iEFlag,
        supvModecd: this.supvModecd
      }
      api.getDecDocNoPullDown(params).then(res => {
        if (res.data) {
          if (!this.isGernalTrade) {
            this.$set(this.searchform[1], 'valueList', res.data)
          } else {
            this.$set(this.searchform[0], 'valueList', res.data)
          }
        }
      })
      if (!this.isGernalTrade) {
        getEmlNoList(this.docTypecd).then(res => {
          if (res.data) {
            this.$set(this.searchform[0], 'valueList', res.data || [])
          }
        })
        api.getCodCusTradeList(this.iEFlag).then(res => {
          if (res.data) {
            this.$set(this.searchform[2], 'valueList', res.data.codCusTrade || [])
          }
        })
      }
    },
    // 打开自定义设置窗口
    handleCustom () {
      this.dialogCustom = true
    },
    setCustom (key) {
      let baseQuery = {
        docTypecd: this.docTypecd,
        iEFlag: this.iEFlag,
        supvModecd: this.supvModecd
      }
      if (key === 'mergeSplit') {
        let data = {}
        this.mergeSplitFileds.forEach(key => {
          data[key] = 1
        })
        data.docTypecd = this.docTypecd
        data.iEFlag = this.iEFlag
        data.supvModecd = this.supvModecd
        mergeSplitApi.addDocMergeSplitList(data).then(res => {
          this.$message.success('设置成功')
        })
      } else if (key === 'internal') {
        let data = {
          ...this.customForm,
          ...baseQuery
        }
        packageListApi.addDocPackageListSet(data).then(res => {
          this.$message.success('设置成功')
        })
      } else if (key === 'internalImport') {
        let data = {
          useType: this.useTypeInternal,
          importType: '2',
          ...baseQuery
        }
        importApi.addDocImportList(data).then(res => {
          this.$message.success('设置成功')
        })
      } else if (key === 'mainImport') {
        let data = {
          useType: this.useTypeMain,
          importType: '1',
          ...baseQuery
        }
        importApi.addDocImportList(data).then(res => {
          this.$message.success('设置成功')
        })
      }
    },
    // 恢复默认设置
    recovery (key) {
      let params = {
        docTypecd: this.docTypecd,
        iEFlag: this.iEFlag,
        supvModecd: this.supvModecd
      }
      if (key === 'mergeSplit') {
        mergeSplitApi.recoveryDefaultData(params).then(res => {
          this.$message.success('设置成功')
          this.mergeSplitFileds = ['gdecd', 'gdsNm', 'dclCurrcd', 'dclUnitcd', 'originCountry']
        })
      } else if (key === 'internal') {
        packageListApi.recoveryDefaultData(params).then(res => {
          this.$message.success('设置成功')
          for (let key in this.customForm) {
            this.customForm[key] = ''
          }
        })
      }
    },
  },
  created () {
    if (this.$route.query.id) {
      this.isReviewEdit = this.$route.query.isReviewEdit
      api.viewSasDocHead(this.$route.query.id).then(res => {
        if (res.data) {
          this.setParams(res.data)
          this.$route.query.docType === 'view' ? this.handleView() : this.handleEdit()
        } else {
          this.$message.error('数据异常')
        }
      })
    } else {
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
      })
      getDictionary(this.dictionaryValue).then(res => {
        this.optionDictionary = res.data
      })
      this.checkReviewSetting()
      if (this.supvModecd === '0110') {
        this.tableQuery = {
          ...this.tableQuery,
          isFilter: 1
        }
        this.templateQuery = {
          ...this.templateQuery,
          supvModecd: this.supvModecd,
          isFilter: 1
        }
      }
    }
  },
  mounted () {
    this.$nextTick(function () {
      !this.$route.query.id && this.getData()
      this.getSearchOptions()
    })
    // if (this.$route.query.decDocNo) {
    //   this.tableQuery.decDocNo = this.$route.query.decDocNo
    //   this.$refs.tableCard.searchForm()
    // }
  },
  activated () {
    this.checkReviewSetting()
  }
}
</script>
<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.formBox {
  border: 1px solid #ebeef5;
  padding: 20px;
  background: #fff;
  margin-bottom: 10px;

  .formBox-title {
    padding-bottom: 10px;
  }
}

.info-box {
  background-color: #fff;
  padding: 15px;
  margin: 0 auto;
  min-height: 100%;

  .btn-group {
    padding-bottom: 10px;
  }
}

.btns-div {
  padding-bottom: 10px;
}

.ckLink {
  color: $--color-primary;
  text-decoration: $--color-primary;
}

.el-checkbox {
  margin-left: 0;
}

.cklabelw123 {
  .el-checkbox {
    width: 123px;
  }
}

.cklabelw143 {
  .el-checkbox {
    width: 140px;
  }
}

.btns-div {
  margin-top: 10px;
  text-align: right;
}

.ckList {
  list-style: none;
  padding: 0;
  overflow: hidden;
}

.ckList li {
  float: left;
  display: inline-block;
  padding-right: 30px;
  color: #666;
}

.red {
  color: #f56c6c;
}

.tip-p {
  background-color: #e9eade;
  margin: 0;
  padding: 10px;
}
</style>
