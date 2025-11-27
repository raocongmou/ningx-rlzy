<template>
  <the-page style="position: relative;">
    <table-card
      v-model="list"
      v-show="!infoVisible"
      v-loading="loading"
      ref="tableCard"
      id="tableCard"
      class="x-table-card--normal pl-10"
      border
      stripe
      no-auto-load
      size="small"
      btnGroup="search"
      labelWidth="120px"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      :form="searchform"
      :extraParam="tableQuery"
      :getList="fetchData"
      :deleteList="deleteData"
      :selectableFn="selectableFn"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleRowClick"
    >
      <span slot="header">{{ titleText }}</span>
    </table-card>

    <div class="info-box" v-if="infoVisible">
      <div class="btn-group" v-if="!isReviewViewDocs">
        <el-button
          @click="handBack"
          size="mini"
          icon="el-icon-back"
          v-if="!$route.query.id"
        >返回
        </el-button>
        <el-button @click="handleAddApprove()" type="primary" v-if="approveFlag" size="mini">提交货代</el-button>
        <el-button @click="returnForwarder" type="primary" v-if="returnFlag" size="mini">退回货代</el-button>
        <el-button @click="revokeApprove" type="primary" v-if="revokeFlag" size="mini">撤销通过</el-button>
        <el-button @click="handleSave()" type="primary" v-if="saveFlag" size="mini">暂存</el-button>
        <el-button @click="doReview" type="primary" v-if="reviewFlag" size="mini">复核</el-button>
        <el-button @click="doRetreatReview" type="primary" v-if="reviewFlag" size="mini">退复核</el-button>
      </div>

      <el-tabs
        type="border-card"
        v-model="activeTabName"
        :before-leave="handleBeforeLeave"
      >
        <el-tab-pane name="message" label="表头信息">
          <message-bill
            v-show="activeTabName === 'message'"
            v-model="docType"
            ref="msgBill"
            :seqNo="seqNo"
            :activeTabName="activeTabName"
            :isGernalTrade="isGernalTrade"
            :isApprove="isApprove"
            :docTypecd="docTypecd"
            :iEFlag="iEFlag"
            :oid="oid"
            :docType="docType"
            :inputCopNo="this.inputCopNo"
            :editablePart="editablePart"
            :highlight="highlight"
            :editInputCopNo="editInputCopNo"
            :editRmkFlag="editRmkFlag"
            @formSave="handleFormSave"
            @getData="getData"
            @headFormChange="v => headForm = v"
          ></message-bill>
        </el-tab-pane>

        <el-tab-pane name="internal" v-if="isView" label="商品明细">
          <internal-tab
            ref="internalTab"
            v-if="activeTabName === 'internal'"
            :headId="oid"
            :isGernalTrade="isGernalTrade"
            :checkType="checkType"
            :chkStatus="chkStatus"
            :generateDocBtnFlag="generateDocBtnFlag"
            :docType="docType"
            :supvModecd="supvModecd"
            :mtpckEndprdMarkcd="mtpckEndprdMarkcd"
            :docTypecd="docTypecd"
            :emNo="emNo"
            :orgFlag="orgFlag"
            :seqNo="seqNo"
            :isauditing="isauditing"
            :iEFlag="iEFlag"
            :isReviewEdit="isReviewEdit"
            :isApprove="isApprove"
            :isApprovePast="isApprovePast"
            :approveType="approveType"
            :editablePart="editablePart"
            :isShowType="isShowType"
            :highlight="highlight"
            :input-cop-no="inputCopNo"
            @handleCkType="handleCheckTypeChange"
            @save-internalTab="saveInternalTab"
            @refreshTable="getData"
          ></internal-tab>
        </el-tab-pane>

        <el-tab-pane name="bigBill" v-if="false" label="大清单">
          <big-bill
            v-if="activeTabName === 'bigBill'"
            :isGernalTrade="isGernalTrade"
            :seqNo="seqNo"
            :docType="docType"
          ></big-bill>
        </el-tab-pane>

        <el-tab-pane name="entry" v-if="isView" label="报关数据">
          <entry-table
            v-if="activeTabName === 'entry'"
            auto-load
            :isGernalTrade="isGernalTrade"
            :docTypecd="docTypecd"
            :seqNo="seqNo"
            :iEFlag="iEFlag"
            :docType="docType"
          ></entry-table>
        </el-tab-pane>

        <!-- 单证管理 -->
        <el-tab-pane
          name="declare"
          v-if="isView"
          label="单证管理"
        >
          <declare-tab
            v-if="activeTabName === 'declare'"
            @handleCkType="handleCheckTypeChange"
            :headId="oid"
            :isGernalTrade="isGernalTrade"
            :checkType="checkType"
            :supvModecd="supvModecd"
            :mtpckEndprdMarkcd="mtpckEndprdMarkcd"
            :docType="docType"
            :docTypecd="docTypecd"
            :emNo="emNo"
            :orgFlag="orgFlag"
            :seqNo="seqNo"
            :isauditing="isauditing"
            :iEFlag="iEFlag"
            :editablePart="editablePart"
            :approveType="approveType"
            :inputCopNo="inputCopNo"
            :headForm="headForm"
          ></declare-tab>
        </el-tab-pane>
        <!-- 资料归档 -->
        <el-tab-pane
          name="docManagement"
          v-if="isView"
          label="资料归档"
        >
          <doc-management-tab
            v-if="activeTabName === 'docManagement'"
            :params="{seqNo, iEFlag}"
            :headForm="headForm"
          ></doc-management-tab>
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-dialog title="初始值模板选择" :visible.sync="dialogTemplateVisible">
      <div class="templateV-box">
        <div>
          <el-button type="primary" @click="handleTemplateSave" size="mini"
          >暂存
          </el-button
          >
          <el-button
            type="primary"
            @click="dialogTemplateVisible = false"
            size="mini"
          >返回
          </el-button
          >
          <el-checkbox
            style="float: right;padding-top:12px;"
            v-model="isInitialValue"
          >是否默认初始值
          </el-checkbox
          >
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
          :getList="fetchDataTemplate"
        >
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
                placeholder="只能上传xls、xlsx文件，且不超过20M"
              ></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>

    <el-dialog
      title="复核商品列表"
      :visible.sync="dialogCkListVisiable"
      width="900px"
    >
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
        :getList="ckFetchData"
      >
      </table-card>
    </el-dialog>

    <el-dialog
      title="商品明细自定义"
      :visible.sync="dialogCustom"
      width="900px"
    >
      <el-form ref="customForm">
        <el-collapse accordion>
          <el-collapse-item title="生成核注清单自定义设置">
            <el-checkbox-group class="cklabelw123" v-model="mergeSplitFileds">
              <el-checkbox
                v-for="item in custom1"
                :disabled="item.disabled"
                :key="item.id"
                :label="item.name"
              >{{ item.label }}
              </el-checkbox>
            </el-checkbox-group>
            <div class="btns-div">
              <el-button
                @click="recovery('mergeSplit')"
                type="primary"
                size="mini"
              >恢复默认设置
              </el-button
              >
              <el-button
                @click="setCustom('mergeSplit')"
                type="primary"
                size="mini"
              >确认
              </el-button
              >
            </div>
          </el-collapse-item>
          <el-collapse-item title="商品明细单默认设置">
            <el-form ref="customForm">
              <!-- <el-checkbox v-model="internalDefalut" label="使用自定义默认设置"></el-checkbox> -->
              <el-row>
                <el-col :span="8">
                  <el-form-item label="原产地区" label-width="100px">
                    <x-filter-select
                      v-model.trim="customForm.origPlaceCode"
                      size="mini"
                      :list="optionDataSource.codCusWorldFirstDistrict"
                    ></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    v-if="iEFlag === 'I'"
                    prop="originCountry"
                    ref="originCountry"
                    label="原产国"
                    label-width="100px"
                  >
                    <x-filter-select
                      size="mini"
                      v-model="customForm.originCountry"
                      :list="optionDataSource.codCusCountry"
                    ></x-filter-select>
                  </el-form-item>
                  <el-form-item
                    v-else
                    label="原产国"
                    ref="destinationCountry"
                    prop="destinationCountry"
                    label-width="100px"
                  >
                    <x-filter-select
                      size="mini"
                      v-model="customForm.destinationCountry"
                      :list="optionDataSource.codCusCountry"
                    ></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    v-if="iEFlag === 'I'"
                    label="最终目的国"
                    ref="destinationCountry"
                    prop="destinationCountry"
                    label-width="100px"
                  >
                    <x-filter-select
                      size="mini"
                      v-model="customForm.destinationCountry"
                      :list="optionDataSource.codCusCountry"
                    ></x-filter-select>
                  </el-form-item>
                  <el-form-item
                    v-else
                    label="最终目的国"
                    label-width="100px"
                    ref="originCountry"
                    prop="originCountry"
                  >
                    <x-filter-select
                      size="mini"
                      v-model="customForm.originCountry"
                      :list="optionDataSource.codCusCountry"
                    ></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item
                    :label="iEFlag === 'I' ? '境内目的地' : '境内货源地'"
                    label-width="100px"
                    prop="districtCode"
                  >
                    <x-filter-select
                      size="mini"
                      v-model="customForm.districtCode"
                      :list="optionDataSource.codCusDistrictrel"
                    ></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="币制"
                    label-width="100px"
                    prop="dclCurrcd"
                    ref="dclCurrcd"
                  >
                    <x-filter-select
                      size="mini"
                      v-model.trim="customForm.dclCurrcd"
                      :list="optionDataSource.codCusCurr"
                    ></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="征免方式"
                    label-width="100px"
                    prop="lvyrlfModecd"
                  >
                    <x-filter-select
                      size="mini"
                      v-model="customForm.lvyrlfModecd"
                      :list="optionDataSource.codCusLevymode"
                    ></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item
                    label="目的地代码"
                    prop="destCode"
                    label-width="100px"
                  >
                    <x-filter-select
                      size="mini"
                      v-model="customForm.destCode"
                      :list="optionDataSource.codCusChinaregionalism"
                    ></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <div class="btns-div">
                <el-button
                  @click="recovery('internal')"
                  type="primary"
                  size="mini"
                >恢复默认设置
                </el-button
                >
                <el-button
                  @click="setCustom('internal')"
                  type="primary"
                  size="mini"
                >确认
                </el-button
                >
              </div>
            </el-form>
          </el-collapse-item>
          <el-collapse-item title="商品明细单导入设置">
            <el-radio v-model="useTypeInternal" label="0"
            >使用默认导入格式
            </el-radio
            >
            <el-radio v-model="useTypeInternal" label="1"
            >使用自定义导入格式
            </el-radio
            >
            <ul class="ckList cklabelw143">
              <li v-for="item in custom2" :key="item.id">
                {{ item.label }}<span v-if="item.required" class="red">*</span>
              </li>
            </ul>
            <p class="tip-p">
              当表头中的“归并方式”等于“人工归并时”，“报关单份数”、“报关单序号”两列为必填项。
            </p>
            <div class="btns-div">
              <el-button
                type="primary"
                @click="setCustom('internalImport')"
                size="mini"
              >确认
              </el-button
              >
            </div>
          </el-collapse-item>
          <el-collapse-item title="进口资料导入设置">
            <el-radio v-model="useTypeMain" label="0"
            >使用默认导入格式
            </el-radio
            >
            <el-radio v-model="useTypeMain" label="1"
            >使用自定义导入格式
            </el-radio
            >
            <ul class="ckList cklabelw143">
              <li v-for="item in custom3" :key="item.id">
                {{ item.label }}<span v-if="item.required" class="red">*</span>
              </li>
            </ul>
            <p class="tip-p">
              “模板编号”若不为空时，则根据导入模板中相关的信息。<br />
              当表头中的“归并方式”等于“人工归并时”，“报关单份数”、“报关单序号”两列为必填项。
            </p>
            <div class="btns-div">
              <el-button
                type="primary"
                @click="setCustom('mainImport')"
                size="mini"
              >确认
              </el-button
              >
            </div>
          </el-collapse-item>
        </el-collapse>
      </el-form>
    </el-dialog>

    <el-dialog title="指派" :visible.sync="dialogAssign" width="600px">
      <div class="templateV-box">
        <div>
          <el-form
            ref="assignItem"
            :model="assignItem"
            label-width="100px"
            size="mini"
            :rules="rules"
          >
            <el-form-item label="接收人员" prop="customsPers">
              <x-filter-select
                size="mini"
                v-model="assignItem.customsPers"
                :list="personArr"
              ></x-filter-select>
            </el-form-item>
          </el-form>
        </div>
        <el-divider></el-divider>
        <div style="text-align: center">
          <el-button type="primary" @click="handleAssignSave" size="mini"
          >确定
          </el-button
          >
          <el-button type="primary" @click="dialogAssign = false" size="mini"
          >取消
          </el-button
          >
        </div>
      </div>
    </el-dialog>

    <el-dialog title="退回" :visible.sync="dialogBackVisible" width="600px">
      <el-form ref="backForm" :model="backForm" :rules="backRules">
        <el-row>
          <el-col>
            <el-form-item label="退回原因" label-width="100px" prop="backNote">
              <el-input type="textarea" rows=3 v-model.trim="backForm.backNote" maxlength="255"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div style="text-align: center;">
          <el-button type="primary" @click="backSave()">确定</el-button>
          <el-button type="primary" @click="dialogBackVisible=false">取消</el-button>
        </div>
      </el-form>
    </el-dialog>

    <dialog-review-setting-start-list
      :reviewrType="iEFlag === 'I' ? '5' : '6'"
      :visible.sync="dialogReviewSettingVisible"
      @save="handleReviewSubmit"
    />
    <!--查看单据过程-->
    <dialog-process
      :visible.sync="visibleDialogProcess"
      :params="{billNo: decDocNo}"
    />
    <!--查看单据复核过程-->
    <dialog-review-process
      :visible.sync="visibleDialogReviewProcess"
      :params="{billOid: oid}"
    />
    <el-dialog title="币制选择" width="600px" class="configuration-dialog" :visible.sync="currChooseVisible">
      <el-form ref="rmbRateForm" :model="rmbRateForm" label-width="100px">
        <el-row :gutter="10" v-if="currType===1">
          <el-col :span="22">
            <el-form-item label="币制">
              <x-filter-select
                v-model="rmbRateForm.curr"
                placeholder="请选择"
                valueKey="code"
                labelKey="name"
                :list="currOptions"
                @change="selectCurr"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10" v-if="currType===1">
          <el-col :span="22">
            <el-form-item label="汇率">
              <el-input type="number" v-model="rmbRateForm.rate">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="22">
            <el-form-item label="联系人">
              <x-filter-select
                v-model="rmbRateForm.linkMan"
                placeholder="请选择"
                valueKey="id"
                labelKey="text"
                :list="linkManOptions"
                @change="selectLinkMan"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="22">
            <el-form-item label="联系人电话">
              <el-input v-model="rmbRateForm.tel" disabled>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="22">
            <el-form-item label="email">
              <el-input v-model="rmbRateForm.email" disabled>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button size="small" @click="currChooseVisible = false">取 消</el-button>
        <el-button size="small" type="primary" @click="doGenerateForeginBill()">确 定</el-button>
      </div>
    </el-dialog>

    <review-operation
      ref="reviewOperation"
      :billOid="$route.query.id"
      :dialogReviewTitle="dialogReviewTitle"
      @getData="getData"
    />
  </the-page>
</template>
<script>
// import MessageBill from '@/views/crrc/components/MessageBill'
// import InternalTab from '@/views/sas/components/InternalTab'
// import BigBill from '@/views/sas/components/BigBill'
// import EntryTable from '@/views/sas/components/EntryTable'
// import DeclareTab from '@/views/sas/components/DeclareTab'
// import DocManagementTab from '@/views/sas/components/DocManagementTab'
// import * as api from '@/api/sas/docHead'
// import * as mergeSplitApi from '@/api/sas/docMergeSplitController'
// import * as packageListApi from '@/api/sas/docPackageListSet'
// import * as importApi from '@/api/sas/docImport'
// import { getPackageList, getFirstArticleDetail } from '@/api/sas/docPackage'
// import {
//   getSasDocConfigList,
//   selectSasDocConfig,
//   addSasDocConfigList,
//   updateSasDocConfigList,
// } from '@/api/sas/docHeadSet'
// import { getEmlNoList, getDataSource, getDictionary } from '@/api/common'
// import oriData from '@/views/sas/components/imExData'
// import ckData from '@/views/sas/components/data'
import UploadAttach from '@/components/UploadAttach'
// import { referralReview, getReviewLog, getSasReviewFlowByBillOid } from '@/api/sas/reviewFlow'
// import { getReviewrSettingTypeList } from '@/api/sas/reviewSetting'
// import DialogReviewSettingStartList from '@/views/entry/EntryList/DialogReviewSettingStartList'
// import { getPushDownReviewr } from '@/api/sas/reviews'
// import DialogProcess from '@/views/sas/reviewMan/ReviewFlow/DialogProcess'
// import { getReportUrl } from '@/api/reportJsp'
// import { selectCopDecDclBscBySeqNo, getEntInfoPerson, getRefEntInfoLinkman } from '@/api/crrc/copDecDclBsc'
// import DialogReviewProcess from '../../sas/reviewMan/ReviewFlow/DialogReviewProcess'
// import ReviewOperation from '../../sas/reviewMan/components/ReviewOperation'
// import { getCurrRateList } from '@/api/cop/copExchangeRate'
// import calculator from '@/utils/calculator'

export default {
  components: {
    MessageBill,
    InternalTab,
    BigBill,
    EntryTable,
    DeclareTab,
    DocManagementTab,
    UploadAttach,
    DialogReviewSettingStartList,
    DialogProcess,
    DialogReviewProcess,
    ReviewOperation,
  },
  provide () {
    return {
      refreshDetail: this.refreshDetail,
      internalTabRefresh: this.internalTabRefresh,
    }
  },
  props: {
    docTypecd: {
      type: String,
      default: '',
    },
    iEFlag: {
      type: String,
      default: '',
    },
    supvModecd: {
      type: String,
      default: '',
    },
  },
  data () {
    // const h = this.$createElement
    return {
      oriData: oriData.call(this),
      ckData,
      headForm: {},
      internalTabNeedRefresh: false,
      visibleDialogProcess: false,
      visibleDialogReviewProcess: false,
      loading: false,
      dialogImport: false,
      dialogCustom: false,
      activeTabName: 'message',
      uploadAction: process.env.VUE_APP_BASE_API + '/sas/sasDocHead/importExcel',
      infoVisible: false,
      dialogCkListVisiable: false,
      dialogTemplateVisible: false,
      dialogReviewSettingVisible: false,
      dialogBackVisible: false,
      isInitialValue: false,
      dialogAssign: false,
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
      searchform: [
        // { name: 'middelMan', label: '实际操作人员', value: this.$store.getters.userInfo.realName }
      ],
      personArr: [],
      tableQuery: {
        iEFlag: this.iEFlag,
        docTypecd: this.docTypecd,
      },
      uploadParams: {
        iEFlag: this.iEFlag,
        docTypecd: this.docTypecd,
        supvModecd: this.supvModecd,
      },
      ckDialogQuery: {
        seqNo: '',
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
      isShowType: false,
      emNo: '',
      oid: '',
      orgFlag: '',
      seqNo: '',
      decDocNo: '', // 业务编号
      chkStatus: '', // 单据状态
      generateDocBtnFlag: false, // 控制【商品明细】页面的'生成报关单/核注清单'按钮的可用
      cargoName: '',
      isReviewEdit: '',
      isApprove: false,
      isApprovePast: false,
      approveType: '',
      approveEtpsnos: '',
      approveEtpsno: '',
      inputCopNo: '',
      reviewFlag: false,
      dialogReviewTitle: '1',
      assignItem: {
        customsPers: '',
        idList: '',
      },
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
          minWidth: '110px',
          hidden: () => this.isGernalTrade,
        },
        // {
        //   prop: 'chkStatusNote',
        //   label: '状态说明',
        //   minWidth: '180px'
        // },
        {
          prop: 'decDocNo',
          label: '业务编号',
          minWidth: '130px',
        },
        {
          prop: 'chkStatusNm',
          label: '单据状态',
          minWidth: '90px',
        },
        {
          prop: 'taxmark',
          label: '减免税标识',
          minWidth: '90px',
          hidden: () => this.iEFlag === 'E',
        },
        {
          prop: 'proName',
          label: '项目名称',
          minWidth: '136px',
        },
        {
          prop: 'gdsNm',
          label: '首条物料名称',
          minWidth: '136px',
        },
        {
          prop: 'tradeScpe',
          label: '贸易条款',
        },
        {
          prop: 'supvModeNm',
          label: '监管方式',
          minWidth: '120px',
        },
        {
          prop: 'prPersonName',
          label: '报关需求人员',
          minWidth: '136px',
        },
        {
          prop: 'customsPers',
          label: '关务人员',
          minWidth: '136px',
        },
        {
          prop: 'middelMan',
          label: '实际操作人员',
          minWidth: '136px',
        },
        // {
        //   prop: 'checkTypeNm',
        //   label: '复核状态',
        //   minWidth: '110px',
        //   align: 'center',
        //   formatter: (row, column, cellValue, index) => {
        //     const self = this
        //     if (row.checkType === '2') {
        //       return h('a', {
        //         class: 'ckLink',
        //         on: {
        //           click: function () {
        //             self.ckDialogQuery.seqNo = row.seqNo
        //             self.dialogCkListVisiable = true
        //             self.$nextTick(function () {
        //               self.$refs.ckTableCard.query()
        //             })
        //           }
        //         }
        //       }, cellValue)
        //     } else {
        //       return h('span', cellValue)
        //     }
        //   }
        // },

        // {
        //   prop: 'iEDate',
        //   label: '进出口日期',
        //   minWidth: '136px'
        // },
        // {
        //   prop: 'dDate',
        //   label: '申报日期',
        //   minWidth: '136px'
        // },

        // {
        //   prop: 'tradeAreaNm',
        //   label: '贸易国(地区)',
        //   width: '120px',
        //   showOverflowTooltip: true
        // },

        // {
        //   prop: 'isauditingNm',
        //   label: '已审核',
        //   minWidth: '110px',
        //   align: 'center'
        // },
        // {
        //   prop: 'checkPer',
        //   label: '复核人',
        //   minWidth: '110px',
        //   align: 'center'
        //   // formatter: (row, column, cellValue, index) => {
        //   //   if (cellValue && row.checkPerId) {
        //   //     return `${cellValue} / ${row.checkPerId}`
        //   //   } else {
        //   //     return ''
        //   //   }
        //   // }
        // },
        // {
        //   prop: 'checkDate',
        //   label: '复核时间',
        //   minWidth: '136px'
        // },
        {
          prop: 'approveEtpsnos',
          label: '校对企业',
          minWidth: '200px',
        },
        {
          prop: 'approvePer',
          label: '校对人',
          minWidth: '136px',
        },
        {
          prop: 'approveTime',
          label: '校对时间',
          minWidth: '136px',
        },
        // {
        //   prop: 'approveTypeNm',
        //   label: '校对状态',
        //   minWidth: '136px'
        // },
        {
          prop: 'approveNote',
          label: '校对不通过原因',
          minWidth: '136px',
        },
        {
          prop: 'decTime',
          label: '录入日期',
          minWidth: '136px',
        },
      ],
      // 归并拆分自定义多选
      mergeSplitFileds: [
        'gdecd', 'gdsNm', 'dclCurrcd', 'dclUnitcd', 'originCountry', 'destinationCountry',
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
          disabled: true,
        },
        {
          label: '商品名称',
          name: 'gdsNm',
          disabled: true,
        },
        {
          label: '币制',
          name: 'dclCurrcd',
          disabled: true,
        },
        {
          label: '申报计量单位',
          name: 'dclUnitcd',
          disabled: true,
        },
        {
          label: '原产国',
          name: 'originCountry',
          disabled: true,
        },
        {
          label: '最终目的国',
          name: 'destinationCountry',
          disabled: true,
        },
        {
          label: '检验检疫编码',
          name: 'ciqCode',
        },
        {
          label: '品牌',
          name: 'brand',
        },
        {
          label: '3C',
          name: 'threec',
        },
        {
          label: '原始发票号',
          name: 'overseasCode',
        },
        {
          label: '订单编号',
          name: 'entPoNo',
        },
        // {
        //   label: '规范申报规格申报',
        //   name: 'dclUprcAmt'
        // },
        {
          label: '原产地区',
          name: 'origPlaceCode',
        },
        {
          label: '柜号',
          name: 'containerId',
        },
        {
          label: '境内目的地',
          name: 'districtCode',
          iEFlag: 'I',
        },
        {
          label: '目的地代码',
          name: 'destCode',
          iEFlag: 'I',
        },
        {
          label: '原始料号',
          name: 'gdsMtno',
        },
      ],
      customForm: {
        origPlaceCode: '',
        originCountry: '',
        destinationCountry: '',
        districtCode: '',
        dclCurrcd: '',
        lvyrlfModecd: '',
        destCode: '',
      },
      backForm: {
        idList: '',
        backNote: '',
        type: '',
        approveNote: '',
      },
      custom2: [
        {
          label: '报关单份数',
          id: 'decNum',
          required: this.orgFlag === '2',
        },
        {
          label: '报关单序号',
          id: 'decListItemNo',
          required: this.orgFlag === '2',
        },
        {
          label: '原始料号',
          id: 'handleGdsMtnoBlur',
          required: true,
        },
        {
          label: '原产国',
          id: 'originCountry',
          required: true,
        },
        {
          label: '最终目的国',
          id: 'destinationCountry',
          required: true,
        },
      ],
      custom3: [
        {
          label: '资料编号',
          id: 'decDocNo',
          required: true,
        },
        {
          label: '账册编号',
          id: 'putrecNo',
          required: true,
        },
        {
          label: '监管方式',
          id: 'supvModecd',
          required: true,
        },
        {
          label: '归并方式',
          required: true,
          id: 'orgFlag',
        },
        {
          label: '报关单份数',
          id: 'decNum',
          required: this.orgFlag === '2',
        },
        {
          label: '报关单序号',
          id: 'decListItemNo',
          required: this.orgFlag === '2',
        },
        {
          label: '原始料号',
          required: true,
          id: 'handleGdsMtnoBlur',
        },
        {
          label: '原产国',
          id: 'originCountry',
          required: true,
        },
        {
          label: '最终目的国',
          id: 'destinationCountry',
          required: true,
        },
      ],
      rules: {
        customsPers: [
          { required: true, message: '请选择接收人员', trigger: 'blur' },
        ],
      },
      backRules: {
        backNote: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
      },
      currChooseVisible: false, // 币制选择弹框flag
      currType: '', // 0:人民币 1:外币
      currOptions: [], // 币制下拉选数据
      linkManOptions: [], // 联系人
      rmbRateForm: {
        curr: '',
        rate: '',
        linkMan: '',
        tel: '',
        email: '',
        linkManOid: '',
      },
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
          iEFlag: this.iEFlag,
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
          importType: '2',
        }
        let data2 = {
          ...data,
          importType: '1',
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
      // let txt1 = this.docTypecd === '1' ? '账册' : '手册'
      let txt2 = this.iEFlag === 'I' ? '进口' : '出口'
      let txt3 = this.supvModecd === '0110' ? '(一般贸易)' : ''
      return txt2 + '资料' + txt3
    },
    // 是否一般贸易
    isGernalTrade: function () {
      return this.supvModecd === '0110'
    },
    btnGroup: function () {
      let arr = [
        { key: 'Refresh', label: '刷新', type: 'primary', icon: 'el-icon-refresh' },
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit-outline' },
        // { key: 'Delete', label: '删除', type: 'primary', icon: 'el-icon-delete' },
        // { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        // { key: 'Copy', label: '复制', type: 'primary', icon: 'el-icon-document-copy' },
        // { key: 'Template', label: '初始值模板', type: 'primary' },
        // { key: 'Review', label: '提转复核', type: 'danger', disabled: false },
        // { key: 'Assign', label: '指派', type: 'primary', icon: 'el-icon-user' },
        // { key: 'Approve', label: '提交货代', type: 'primary', icon: 'el-icon-s-check' },
        { key: 'Return', label: '退回', type: 'primary', icon: 'el-icon-user' },
        { key: 'GenerateCLP', label: '生成箱单', type: 'primary', icon: 'el-icon-document-add' },
        {
          key: 'GenerateBill',
          label: '生成发票',
          type: 'primary',
          icon: 'el-icon-document-add',
          isDropDownBtn: true,
          dropdownList: [
            { key: 'GenerateRMBBill', label: '出口发票（原币种）' },
            { key: 'GenerateForeignBill', label: '出口发票（外币）' },
          ],
        },
        // { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload', disabled: false },
        { key: 'ViewReviewProcess', label: '查看复核过程', type: 'primary', icon: 'el-icon-s-custom' },
        { key: 'ViewProcess', label: '查看单据已处理过程', type: 'primary', icon: 'el-icon-s-custom' },
        // { key: 'Custom', label: '内部通知自定义', type: 'primary' },
      ]
      if (!this.reviewrFlag) {
        arr = arr.filter(item => {
          return item.key !== 'Review'
        })
      }
      if (this.iEFlag === 'I') {
        arr = arr.filter(item => {
          return item.key !== 'GenerateCLP' && item.key !== 'GenerateBill'
        })
      }

      return arr
    },
    saveFlag: function () {
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      const flag = this.docType !== 'view' &&
        this.activeTabName === 'message' &&
        (this.$route.query.id !== null || (this.checkType !== '1' && this.checkType !== '2')) &&
        (
          ([null, '', '0', '3'].includes(this.approveType) && this.inputCopNo === userInputCopNo) ||
          (['1'].includes(this.approveType) && this.inputCopNo !== userInputCopNo)
        )
      return flag
    },
    approveFlag: function () {
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      const flag = this.docType !== 'view' && this.inputCopNo === userInputCopNo && [null, '', '0', '3'].includes(this.approveType)
      return flag
    },
    returnFlag: function () {
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      const flag = this.docType !== 'view' && this.inputCopNo === userInputCopNo && ['2'].includes(this.approveType) && [null, '', '0', '3'].includes(this.checkType)
      return flag
    },
    revokeFlag: function () {
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      const flag = this.docType !== 'view' && this.inputCopNo !== userInputCopNo && ['4'].includes(this.chkStatus)
      return flag
    },
    editablePart () {
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      return this.oid !== '' &&
        (this.inputCopNo !== userInputCopNo && this.cargoName === userInputCopNo) &&
        (this.approveType && this.approveType === '1') &&
        this.isauditing === '0' &&
        [null, '', '0', '3'].includes(this.checkType)
    },
    editInputCopNo () {
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      return this.oid !== '' && this.inputCopNo === userInputCopNo && [null, '', '0', '3'].includes(this.approveType) && this.isauditing === '0' && [null, '', '0', '3'].includes(this.checkType)
    },
    editRmkFlag () {
      return this.docType !== 'view' && [null, '', '3'].includes(this.checkType)
    },
    highlight () {
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      return (this.docType === 'view' || (this.docType === 'edit' && ['1', '2'].includes(this.approveType))) && this.inputCopNo === userInputCopNo
    },
    // 是否为单证资料查看
    isReviewViewDocs () {
      return this.$route.query._isReviewViewDocs === 'true'
    },
  },
  methods: {
    getReviewFlag () {
      getSasReviewFlowByBillOid(this.$route.query.id).then(res => {
        if (res.data) {
          this.reviewFlag = true
        } else {
          this.reviewrFlag = false
        }
      })
    },
    saveInternalTab () {
      this.$refs.msgBill && this.$refs.msgBill.billTablecardGet()
      // this.$refs.msgBill.save()
    },
    fetchData: api.getSasDocHeadList,
    deleteData: api.deleteSasDocHeadByList,
    ckFetchData: getPackageList,
    // 刷新详情
    refreshDetail () {
      this.infoVisible = false
      this.$nextTick(() => {
        this.infoVisible = true
      })
    },
    getData () {
      this.$refs.tableCard.query()
    },
    setParams (data) {
      this.oid = data.oid
      this.seqNo = data.seqNo
      this.orgFlag = data.orgFlag
      this.isauditing = data.isauditing
      this.emNo = data.putrecNo
      this.chkStatus = data.chkStatus
      this.checkType = data.checkType
      this.mtpckEndprdMarkcd = data.mtpckEndprdMarkcd
      this.approveType = data.approveType
      this.approveEtpsno = data.approveEtpsno
      this.inputCopNo = data.inputCopNo
      this.cargoName = data.cargoName
      if (this.supvModecd !== '0110') {
      }
      const userInputCopNo = this.$store.getters.userInfo.inputCopNo
      if (this.inputCopNo === userInputCopNo) {
        this.isApprovePast = true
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
    handleRefresh () {
      this.$refs.tableCard.refresh()
    },
    handleAdd () {
      this.oid = ''
      this.checkType = ''
      this.docType = 'add'
      this.infoVisible = true
    },
    handleView () {
      if (this.oid !== '') {
        this.docType = 'view'
        this.isShowType = false
        this.infoVisible = true
      } else {
        this.$message({
          message: '请选择一条记录',
          type: 'warning',
        })
      }
    },
    handleEdit () {
      if (this.oid !== '') {
        // const userInputCopNo = this.$store.getters.userInfo.inputCopNo
        // if (this.editablePart) {
        //   this.docType = 'edit'
        // } else if (this.approveEtpsno === userInputCopNo || this.inputCopNo !== userInputCopNo || this.approveType === '1' || this.approveType === '2') {
        //   this.docType = 'view'
        //   this.isShowType = true
        // } else {
        // 使用generateDocBtnFlag来控制【商品明细】页面的'生成报关单/核注清单'按钮的可用。
        // 当前登录人企业代码是货代企业代码，且单据状态chkStatus=9-已复核时，才可用按钮
        const userInputCopNo = this.$store.getters.userInfo.inputCopNo
        if (this.cargoName === userInputCopNo && this.chkStatus === '9') {
          this.generateDocBtnFlag = true
        }
        if (['7', '9'].includes(this.chkStatus)) { // 单据状态：7-待复核 9-已复核 的记录在【单证管理】页面不显示'上传、删除'按钮
          this.docType = 'view'
        } else {
          this.docType = 'edit'
        }
        // }
        this.infoVisible = true
      } else {
        this.$message({
          message: '请选择一条记录',
          type: 'warning',
        })
      }
    },
    handleDelete () {
      if (this.approveEtpsnos === this.$store.getters.userInfo.inputCopNo) {
        this.$message({
          message: '校对企业不能删除该数据！',
          type: 'warning',
        })
        return
      }
      const rows = this.$refs.tableCard.getSelectedRows()
      if (rows.length > 0) {
        let oids = []
        for (let i = 0; i < rows.length; i++) {
          oids.push(rows[i].oid)
        }
        var oidList = oids.join(',')
        api.deleteSasDocHeadByList(oidList).then(res => {
          if (res.code === 1) {
            this.$message({
              type: 'success',
              message: '删除成功',
            })
            this.$refs.tableCard.query()
          } else {
            this.$message({
              type: 'error',
              message: res.message,
            })
          }
        })
      } else {
        this.$message({
          message: '请至少选择一条数据',
          type: 'warning',
        })
      }
    },
    handleSave () {
      return new Promise(resolve => {
        this.$refs.msgBill.save(resolve)
      })
    },
    async handleAddApprove () {
      try {
        await this.handleSave()
        await this.$refs.msgBill.approve()
        this.handBack()
        this.getData()
      } catch (e) {
        console.warn(e)
      }
    },
    revokeApprove () {
      const params = {
        idList: this.oid,
      }
      api.revokeApprove(params).then(res => {
        if (res.code === 1) {
          this.$message({
            message: '撤销通过成功',
            type: 'success',
          })
          this.$refs.tableCard.query()
        } else {
          this.$message({
            message: res.data.message,
            type: 'warning',
          })
        }
      })
    },
    returnForwarder () {
      this.backForm.idList = this.oid
      this.backForm.type = '2'
      this.dialogBackVisible = true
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
        supvModecd: this.supvModecd,
      }
      if (this.templateOid === '') {
        addSasDocConfigList(params).then(res => {
          this.$message({
            type: 'success',
            message: '暂存成功',
          })
          this.dialogTemplateVisible = false
        })
      } else {
        updateSasDocConfigList(params).then(res => {
          this.$message({
            type: 'success',
            message: '暂存成功',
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
    handleAssign (row) {
      const rows = this.$refs.tableCard.getSelectedRows()
      if (rows.length > 0) {
        let oids = []
        for (let i = 0; i < rows.length; i++) {
          if (rows[i].isauditing === '1' || rows[i].checkType === '1' || rows[i].checkType === '2') {
            this.$message({
              message: '请选择未审核或未提转复核的数据！',
              type: 'warning',
            })
            return
          }
          if (rows[i].customsPers !== this.$store.getters.userId) {
            this.$message({
              message: '请选择当前指派人员的数据！',
              type: 'warning',
            })
            return
          }
          oids.push(rows[i].oid)
        }
        this.assignItem.idList = oids.join(',')
        getPushDownReviewr().then(res => {
          this.personArr = res.data
          this.dialogAssign = true
        })
      } else {
        this.$message({
          message: '请至少选择一条数据',
          type: 'warning',
        })
      }
    },
    handleApprove () {
      const rows = this.$refs.tableCard.getSelectedRows()
      if (rows.length > 0) {
        let oids = []
        // let seqNos = []
        // let arr = []
        for (let i = 0; i < rows.length; i++) {
          if (rows[i].approveType === '1' || rows[i].approveType === '2') {
            this.$message({
              message: '请选择未提交货代/报关行的数据！',
              type: 'warning',
            })
            return
          } else if (rows[i].inputCopNo !== this.$store.getters.userInfo.inputCopNo) {
            this.$message({
              message: '请选择录入企业的数据！',
              type: 'warning',
            })
            return
          } else {
            oids.push(rows[i].oid)
            // seqNos.push(rows[i].seqNo)
          }
        }
        this.assignItem.idList = oids.join(',')
        this.doUpdateSasDocHeadApprove()
        // if (seqNos.length === rows.length) {
        //   Promise.all(seqNos.map(item => api.setReview(item))).then(results => {
        //     const index = results.findIndex(item => item.code !== 1)
        //     if (index === -1) {
        //       this.assignItem.idList = oids.join(',')
        //       this.doUpdateSasDocHeadApprove()
        //     }
        //   })
        // }
        this.$refs.tableCard.doLayout()
      } else {
        this.$message({
          message: '请至少选择一条数据',
          type: 'warning',
        })
      }
    },
    doUpdateSasDocHeadApprove () {
      api.updateSasDocHeadApprove(this.assignItem).then(res => {
        if (res.code === 1) {
          this.$message({
            message: '提交货代成功',
            type: 'success',
          })
          this.$refs.tableCard.query()
        } else {
          this.$message({
            message: res.data.message,
            type: 'warning',
          })
        }
      })
    },
    handleReturn () {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row.isauditing === '1' || row.checkType === '1' || row.checkType === '2' || row.approveType === '1' || row.approveType === '2') {
        this.$message({
          message: '请选择未审核、未提转复核和未校对的数据！',
          type: 'warning',
        })
        return
      }
      this.backForm.idList = row.oid
      this.backForm.type = '1'
      this.dialogBackVisible = true
    },
    handleViewProcess () {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row) {
        this.decDocNo = row.decDocNo
        getReviewLog({ billNo: row.decDocNo }).then(res => {
          if (res.data.length === 0) {
            this.$message.warning('无相关单据处理过程！')
          } else {
            this.visibleDialogProcess = true
          }
        })
      }
    },
    handleViewReviewProcess () {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row) {
        if (row.checkType === '1' || row.checkType === '2' || row.checkType === '3') {
          this.visibleDialogReviewProcess = true
        } else {
          this.$message.warning('未提转复核!')
        }
      }
    },
    backSave () {
      this.$refs.backForm.validate((valid) => {
        if (valid) {
          if (this.backForm.type === '1') {
            api.sasDocHeadBack(this.backForm).then(res => {
              if (res.code === 1) {
                this.$message({
                  message: '退回成功',
                  type: 'success',
                })
                this.dialogBackVisible = false
                this.$refs.tableCard.query()
              } else {
                this.$message({
                  message: res.data.message,
                  type: 'warning',
                })
              }
            })
          } else if (this.backForm.type === '2') {
            this.backForm.approveNote = this.backForm.backNote
            api.updateSasDocHeadReturnForwarder(this.backForm).then(res => {
              if (res.code === 1) {
                this.$message({
                  message: '退回贷代成功',
                  type: 'success',
                })
                this.dialogBackVisible = false
                this.$refs.tableCard.query()
              } else {
                this.$message.warning(res.data.message)
              }
            })
          }
        }
      })
    },
    handleAssignSave () {
      this.$refs.assignItem.validate((valid) => {
        if (valid) {
          api.updateSasDocHeadAssign(this.assignItem).then(res => {
            if (res.code === 1) {
              this.$message({
                message: '修改成功',
                type: 'success',
              })
              this.dialogAssign = false
              this.$refs.tableCard.query()
            } else {
              this.$message({
                message: res.data.message,
                type: 'warning',
              })
            }
          })
        } else {
          return false
        }
      })
    },
    selectableFn (row) {
      return (row.checkType !== '1' && row.checkType !== '2' && !['1', '2'].includes(row.approveType))
    },
    saveCurrentPaneForm (callback) {
      console.log('saveCurrentPaneForm', this.activeTabName)
      const currentRef = {
        'message': this.$refs.msgBill,
        'internal': this.$refs.internalTab,
      }[this.activeTabName]

      if (currentRef && currentRef.hasChanged()) {
        this.$confirm(
          '是否保存当前数据？',
          '提示',
          { type: 'warning' },
        ).then(() => {
          currentRef.save(() => {
            callback()
          })
        }).catch(() => {
          currentRef.revertFormData()
          callback()
        })
      } else {
        callback()
      }
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    handleBeforeLeave (activeName, oldActiveName) {
      console.log('handleBeforeLeave', activeName, oldActiveName)
      return new Promise((resolve, reject) => {
        this.saveCurrentPaneForm(() => {
          resolve()
          this.handleTabClick({ name: activeName })
        })
      })
    },
    handleTabClick (d) {
      if (d.name === 'message') {
        this.$nextTick(function () {
          this.$refs.msgBill && this.$refs.msgBill.checkBodyData()
        })
      }
      if (d.name === 'internal' && this.internalTabNeedRefresh) {
        this.$nextTick(function () {
          this.$refs.internalTab && this.$refs.internalTab.getData()
          this.internalTabNeedRefresh = false
        })
      }
    },
    handBack () {
      this.docType = ''
      this.infoVisible = false
      this.activeTabName = 'message'
      this.handleRefresh()
    },
    handleCopy () {
      this.$prompt('请输入资料编号', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      }).then(({ value }) => {
        let data = {
          oid: this.oid,
          decDocNo: value,
        }
        api.copySasDocHead(data).then(res => {
          this.$message({
            type: 'success',
            message: '复制成功',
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
        decUserid: currentRow.customsPers, // 申请人ID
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
            text: '正在检查数据...',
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
          type: 'warning',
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
      const formFields = this.isGernalTrade ? this.copyArray(this.oriData.gtForm) : this.copyArray(this.oriData.form)
      const overseasCEname = formFields.find(field => field.name === 'overseasCEname')
      overseasCEname.label = this.iEFlag === 'I' ? '境外发货人' : '境外收货人'
      this.searchform = formFields

      const params = {
        docTypecd: this.docTypecd,
        iEFlag: this.iEFlag,
        supvModecd: this.supvModecd,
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
      this.getReviewFlag()
    },
    // 打开自定义设置窗口
    handleCustom () {
      this.dialogCustom = true
    },
    setCustom (key) {
      let baseQuery = {
        docTypecd: this.docTypecd,
        iEFlag: this.iEFlag,
        supvModecd: this.supvModecd,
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
          ...baseQuery,
        }
        packageListApi.addDocPackageListSet(data).then(res => {
          this.$message.success('设置成功')
        })
      } else if (key === 'internalImport') {
        let data = {
          useType: this.useTypeInternal,
          importType: '2',
          ...baseQuery,
        }
        importApi.addDocImportList(data).then(res => {
          this.$message.success('设置成功')
        })
      } else if (key === 'mainImport') {
        let data = {
          useType: this.useTypeMain,
          importType: '1',
          ...baseQuery,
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
        supvModecd: this.supvModecd,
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
    // 商品明细刷新
    internalTabRefresh () {
      this.internalTabNeedRefresh = true
    },
    // 生成箱单
    handleGenerateCLP () {
      this.clearRateForm()
      this.getEntInfoPerson()
      this.currType = 2
      this.rmbRateForm.curr = '0'
      this.currChooseVisible = true
    },
    // 生成RMB发票
    handleGenerateRMBBill () {
      // this.commonGenerate('dclinvno', 0)
      this.getEntInfoPerson()
      this.currType = 0
      this.currChooseVisible = true
      this.clearRateForm()
      this.rmbRateForm.curr = '0'
    },
    // 生成外币发票
    handleGenerateForeignBill () {
      this.clearRateForm()
      this.currType = 1
      this.rmbRateForm.curr = ''
      getFirstArticleDetail(this.seqNo).then(res => {
        if (res.data) {
          getCurrRateList(res.data.dclCurrcd).then(res => {
            this.currOptions = res.data
          })
        }
      })

      this.getEntInfoPerson()
      this.currChooseVisible = true
    },
    getEntInfoPerson () {
      const row = this.$refs.tableCard.getCurrentRow()
      const params = {
        tradeCode: row.overseasCCode,
      }
      getEntInfoPerson(params).then(res => {
        this.linkManOptions = res.data
      })
    },
    // 汇率
    selectCurr (val, label, option) {
      // this.rmbRateForm.rate = +calculator(option.usdRate).mul(0.01)
      this.rmbRateForm.rate = option.dclCurrcdRate
    },
    // 联系人
    selectLinkMan (val, label, option) {
      if (label) {
        this.rmbRateForm.linkManOid = option.oid
        const row = this.$refs.tableCard.getCurrentRow()
        const params = {
          tradeCode: row.overseasCCode,
          linkMan: label,
        }
        getRefEntInfoLinkman(params).then(res => {
          this.rmbRateForm.tel = res.data.phone
          this.rmbRateForm.email = res.data.email
        })
      } else {
        this.clearRateForm()
      }
    },
    clearRateForm () {
      this.rmbRateForm.rate = ''
      this.rmbRateForm.curr = ''
      this.rmbRateForm.tel = ''
      this.rmbRateForm.email = ''
      this.rmbRateForm.linkMan = ''
      this.rmbRateForm.linkManOid = ''
    },
    doGenerateForeginBill () {
      if (this.currType === '2') {
        this.commonGenerate('dclcontainer')
      } else {
        this.commonGenerate('dclinvno')
      }
    },
    commonGenerate (type) {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row) {
        selectCopDecDclBscBySeqNo(row.seqNo).then(res => {
          if (!res.data) {
            this.$message.error('未查询到报关申请信息！')
            return
          }
          // 报关申请单表头信息
          let copDecDclBscHeadInfo = res.data
          const params = {
            oid: copDecDclBscHeadInfo.oid,
          }
          if (type === 'dclcontainer') {
            params['seqNo'] = row.seqNo
          } else if (type === 'dclinvno') {
            params['type'] = this.rmbRateForm.curr
            params['rate'] = this.rmbRateForm.rate
            params['linkManOid'] = this.rmbRateForm.linkManOid
          }
          window.open(getReportUrl(type, params), '_blank')
        })
      }
    },
    defaultOptions (baseCode, optionsData) {
      this[optionsData] = this.optionDataSource[baseCode]
    },
    filterOptions (val, pr, optionsData) {
      let newArr = []
      let options = this.optionDataSource[pr] || []
      if (val) {
        for (let i = 0; i < options.length; i++) {
          if (options[i].id.indexOf(val) !== -1 || options[i].text.indexOf(val) !== -1) {
            newArr.push(options[i])
          }
        }
      } else {
        newArr = options
      }
      this[optionsData] = newArr
    },
    doReview () {
      this.dialogReviewTitle = '1'
      this.$refs.reviewOperation.openDialogReview(this.dialogReviewTitle)
    },
    doRetreatReview () {
      this.dialogReviewTitle = '2'
      this.$refs.reviewOperation.openDialogReview(this.dialogReviewTitle)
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
          isFilter: 1,
        }
        this.templateQuery = {
          ...this.templateQuery,
          supvModecd: this.supvModecd,
          isFilter: 1,
        }
      }
    }
  },
  mounted () {
    this.getSearchOptions()
    this.$nextTick(() => {
      const paramD = {
        middelMan: this.$store.getters.userInfo.realName,
      }
      if (this.isGernalTrade) {
        setTimeout(() => {
          this.$refs.tableCard.setFormData(paramD)
        }, 500)
      }
      !this.$route.query.id && this.$refs.tableCard.query(paramD)
    })
    // if (this.$route.query.decDocNo) {
    //   this.tableQuery.decDocNo = this.$route.query.decDocNo
    //   this.$refs.tableCard.searchForm()
    // }
    // if (this.personArr.length === 0) {
    //   getPushDownReviewr().then(res => {
    //     this.personArr = res.data
    //   })
    // }
  },
  activated () {
    this.checkReviewSetting()
  },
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
