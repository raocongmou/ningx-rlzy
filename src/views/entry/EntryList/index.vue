<template>
  <the-page>
    <x-collapse-card
      ref="xCollapseCard"
      title="查询条件"
      :default-visible="true"
    >
      <x-dynamic-form
        ref="vcDynamicForm"
        size="mini"
        :value="formD"
        :fields="tableFormFields"
      >
        <div>
          <el-button @click="handleQuery" type="primary" size="mini"
            >搜索</el-button
          >
          <el-button @click="resetFiled" size="mini">清除</el-button>
          <el-button @click="handleCustomForm" size="mini"
            >自定义搜索条件</el-button
          >
        </div>
      </x-dynamic-form>
    </x-collapse-card>

    <el-tabs
      v-model="activeName"
      style="margin-top: 15px"
      type="border-card"
      @tab-click="handleTabClick"
    >
      <el-tab-pane label="预录入申报" name="pre">
        <!--oriData-->
        <table-card
          ref="vcTableCardPre"
          class="x-table-card--inside"
          border
          stripe
          show-radio
          no-auto-load
          size="small"
          labelWidth="80px"
          btnGroup="refresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="240"
          :extraBtns="btnGroup"
          :extraParam="extraParam"
          :columns="tableColumnsPre"
          @action="handleActions"
          @extraBtnAction="handleActions"
          :getList="fetchDataPre"
        />
      </el-tab-pane>
      <el-tab-pane label="审批（正式）数据" name="zs">
        <table-card
          ref="vcTableCard"
          class="x-table-card--inside"
          border
          stripe
          show-radio
          no-auto-load
          size="small"
          labelWidth="80px"
          btnGroup="refresh"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="200"
          :extraBtns="btnGroup2"
          :extraParam="extraParam"
          :columns="tableColumns"
          @extraBtnAction="handleActions"
          @action="handleActions"
          :getList="fetchData"
        />
      </el-tab-pane>
    </el-tabs>

    <el-dialog
      title="补充导入"
      :visible.sync="dialogSupplementImport"
      width="600px"
    >
      <el-form ref="importSupplementForm" :model="importSupplementForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList2">
              <UploadAttach
                v-model="importSupplementForm.attList"
                accept=".txt,.xls,.xlsx"
                @upLoadSupplementCallback="upLoadSupplementCallback"
                :uploadAction="uploadSupplentAction"
                drag
                placeholder="只能上传txt、xls、xlsx文件，且不超过20M"
              ></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog
      title="报关单导入"
      :visible.sync="dialogEntryImport"
      width="600px"
    >
      <el-form ref="importEntryForm" :model="importEntryForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList2">
              <UploadAttach
                v-model="importEntryForm.attList"
                accept=".txt,.xls,.xlsx"
                @upLoadCallback="upLoadEntryCallback"
                :uploadAction="uploadEntryAction"
                drag
                placeholder="只能上传txt、xls、xlsx文件，且不超过20M"
              ></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog
      title="发票号订单号导入"
      :visible.sync="dialogImport"
      width="600px"
    >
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
                placeholder="只能上传txt、xls、xlsx文件，且不超过20M"
              ></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>

    <dialog-receipt-view
      ref="vcReceiptView"
      :visible.sync="dialogReceiptViewVisible"
    />
    <dialog-hand-approval
      ref="vcHandApproval"
      :visible.sync="dialogHandApprovalVisible"
      @done="handleHandApprovalDone"
    />
    <dialog-checkbox
      value-key="name"
      :visible.sync="dialogFormVisible"
      :list="customFormList"
      :checkedList="defaultFormItems"
      @save="handleCustomFormSave"
    />
    <dialog-checkbox
      value-key="prop"
      :visible.sync="dialogColumnsVisible"
      :list="tableData.columns"
      :checkedList="defaultColumns"
      @save="handleCustomColumnsSave"
    />
    <dialog-review-setting-start-list
      :reviewrType="ieFlag === 'I' ? '2' : '4'"
      :visible.sync="dialogReviewSettingVisible"
      @save="handleReviewSettingSave"
    />
    <dialog-review-setting-node-list
      :reviewrType="ieFlag === 'I' ? '2' : '4'"
      :visible.sync="dialogReviewSettingNodeVisible"
      @save="handleReviewSettingSave"
    />
    <el-dialog
      title="补充表头信息"
      width="800px"
      :visible.sync="dialogSupplementVisible"
      :append-to-body="true"
    >
      <el-form size="mini" :model="fromData" label-width="120px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="申报日期">
              <el-date-picker
                value-format="yyyy-MM-dd"
                v-model="fromData.dclTime"
                type="date"
                placeholder="选择日期"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="运输工具名称">
              <el-input v-model="fromData.trafName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="航次号">
              <el-input v-model="fromData.voyNo"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="提运单号">
              <el-input v-model="fromData.billNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="件数">
              <el-input v-model="fromData.packNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="毛重(KG)">
              <el-input v-model="fromData.grossWet"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="净重(KG)">
              <el-input v-model="fromData.netWt"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: center">
          <el-button @click="dialogSupplementVisible = false" size="small"
            >取消</el-button
          >
          <el-button @click="saveSupplementData" size="small" type="primary"
            >保存</el-button
          >
        </el-row>
      </el-form>
    </el-dialog>
    <div
      v-if="exportExcelloading"
      class="exportExcelloading"
      v-loading="exportExcelloading"
      element-loading-text="正在导出..."
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(255,255,255,1)"
    ></div>
    <dialog-process
      :visible.sync="visibleDialogProcess"
      :params="{ billNo: etpsPreentNo }"
    />
    <!--查看单据复核过程-->
    <dialog-review-process
      :visible.sync="visibleDialogReviewProcess"
      :params="{ billOid: oid }"
    />
    <dialog-entry-back-fill
      ref="vcDialogEntryBackFill"
      @save="getData()"
    ></dialog-entry-back-fill>
    <dialog-status-query ref="vcDialogStatusQuery"></dialog-status-query>
  </the-page>
</template>
<script>
import oriData from "./data.js";
import {
  synNoticeArrival,
  getEntryList,
  getPreEntryList,
  exportExcel,
  exportCusExcel,
  exportExcelAll,
  getCodCusSystemParameter,
  getUserDefinedList,
  setUserDefinedList,
  cancelApply,
  getEntryInfo,
  exportPDFByList,
  exportPDFZipByList,
  updateEntryHeadApprove,
  checkHSCode,
  checkDeclPrice,
} from "@/api/entry";
import request from "@/utils/request";
import { referralReview, getReviewLog } from "@/api/sas/reviewFlow";
import DialogCheckbox from "@/components/DialogCheckbox";
import DialogReceiptView from "./DialogReceiptView";
import DialogHandApproval from "./DialogHandApproval";
import DialogReviewSettingStartList from "./DialogReviewSettingStartList";
import DialogReviewSettingNodeList from "@/views/entry/EntryList/DialogReviewSettingNodeList";
import UploadAttach from "@/components/UploadAttach";
import DialogProcess from "@/views/sas/reviewMan/ReviewFlow/DialogProcess";
import DialogReviewProcess from "@/views/sas/reviewMan/ReviewFlow/DialogReviewProcess";
import DialogEntryBackFill from "./components/DialogEntryBackFill";
import DialogStatusQuery from "./DialogStatusQuery";

export default {
  name: "EntryList",
  props: {
    ieFlag: String,
  },
  components: {
    DialogHandApproval,
    DialogCheckbox,
    DialogReceiptView,
    DialogReviewSettingStartList,
    DialogReviewSettingNodeList,
    UploadAttach,
    DialogProcess,
    DialogEntryBackFill,
    DialogReviewProcess,
    DialogStatusQuery,
  },
  data() {
    const h = this.$createElement;
    return {
      oriData: oriData(this),
      visibleDialogProcess: false,
      dialogReceiptViewVisible: false,
      dialogHandApprovalVisible: false,
      dialogFormVisible: false,
      dialogColumnsVisible: false,
      dialogReviewSettingVisible: false,
      dialogReviewSettingNodeVisible: false,
      dialogSupplementImport: false,
      dialogEntryImport: false,
      exportExcelloading: false,
      dialogSupplementVisible: false,
      visibleDialogReviewProcess: false,
      oid: "",
      etpsPreentNo: "",
      fromData: {
        oid: "",
        dclTime: "",
        trafName: "",
        voyNo: "",
        billNo: "",
        packNo: "",
        grossWet: "",
        netWt: "",
      },
      dialogImport: false,
      importSupplementForm: {
        attList: [],
      },
      importEntryForm: {
        attList: [],
      },
      importForm: {
        attList: [],
      },
      uploadAction:
        process.env.VUE_APP_BASE_API + "/sas/sasAssociativeTable/list/import",
      uploadSupplentAction:
        process.env.VUE_APP_BASE_API + "/entry/entry/entryHeadCus/import",
      uploadEntryAction:
        process.env.VUE_APP_BASE_API +
        "/zc/copDecDclBsc/importForEntry?ieFlag=" +
        this.ieFlag,
      /* actionColumnsPre: [
        {
          key: 'Edit',
          label: '编辑',
          disabled: (row) => {
            return !!(row.taskCode && row.groupNo)
          }
        }, // 除了"key"属性，其他的属性与el-button相同
        { key: 'ViewReceipt', label: '查看回执' },
        {
          key: 'HandApproval',
          label: '手工审批',
          hidden: (row) => {
            return !this.isHandApproval
          }
        }
      ], */
      /* actionColumns: [
        {
          key: 'Edit',
          label: '查阅',
          disabled: (row) => {
            return !!(row.taskCode && row.groupNo)
          }
        }, // 除了"key"属性，其他的属性与el-button相同
        { key: 'ViewReceipt', label: '查看回执' },
        {
          key: 'CancelHandApproval',
          label: '取消审核',
          hidden: (row) => {
            return (!this.isHandApproval)
          }
        }
      ], */

      formD: {},
      activeName: "pre",
      defaultFormItems: [
        "realSeqNo",
        "entryId",
        "seqNo",
        "chkStatus",
        "tradeMode",
        "taxmark",
      ],
      defaultColumnsPre: [
        "realSeqNo",
        "seqNo",
        "taxmark",
        "entryId",
        "chkStatusName",
        "chkStatusTypeNm",
        "manualNo",
        "contrNo",
        "reviewrStatus",
        "dclTime",
        "ieDate",
      ],
      defaultColumns: [
        "realSeqNo",
        "seqNo",
        "entryId",
        "chkStatusName",
        "chkStatusTypeNm",
        "manualNo",
        "contrNo",
        "reviewrStatus",
        "dclTime",
        "ieDate",
      ],
      // 是否可以手工审批
      isHandApproval: false,
      jmEntryInfo: false,
      tableData: {
        columns: [
          {
            label: "序号",
            type: "index",
            width: "48",
            align: "center",
          },
          {
            prop: "seqNo",
            label: "预录入号",
            minWidth: "152",
          },
          {
            prop: "chkStatusTypeNm",
            align: "center",
            minWidth: "100",
            label: "单据状态",
          },
          {
            prop: "taxmark",
            align: "center",
            minWidth: "100",
            label: "减免税标识",
            hidden: () => this.ieFlag === "E",
          },
          {
            prop: "etpsPreentNo",
            minWidth: "200",
            label: "业务单据编号",
          },
          {
            prop: "proName",
            minWidth: "200",
            label: "项目名称",
          },
          {
            prop: "firstGName",
            minWidth: "200",
            label: "首条物料名称",
          },
          {
            prop: "entryId",
            minWidth: "150",
            label: "报关单号",
          },
          {
            prop: "realSeqNo",
            label: "统一编号",
            minWidth: "150",
          },
          {
            prop: "manualNo",
            minWidth: "120",
            label: "备案号",
          },
          {
            prop: "contrNo",
            minWidth: "100",
            label: "合同协议号",
          },
          {
            prop: "purchaseNo",
            minWidth: "170",
            label: "购货单号",
            formatter: (row, column, cellValue, index) => {
              const self = this;
              if (row.purchaseNo === "" || row.purchaseNo === null) {
                cellValue = "编辑";
              }
              return h(
                "a",
                {
                  class: "ckLink",
                  on: {
                    click: function () {
                      self.$router.push({
                        path: "/entryAssociative",
                        query: {
                          seqNo: row.seqNo,
                          ieFlag: row.ieFlag,
                          taskCode: "",
                          groupNo: "",
                          readonly: true,
                        },
                      });
                    },
                  },
                },
                cellValue
              );
            },
          },
          {
            prop: "orderNo",
            minWidth: "170",
            label: "订单号",
            formatter: (row, column, cellValue, index) => {
              const self = this;
              var isAnyValue = false;
              if (row.orderNo === "" || row.orderNo === null) {
                cellValue = "导入";
                isAnyValue = true;
              }
              return h(
                "a",
                {
                  class: "ckLink",
                  on: {
                    click: function () {
                      if (isAnyValue) {
                        self.handleImport();
                      } else {
                        self.$router.push({
                          path: "/entryInvoiceOrder",
                          query: {
                            seqNo: row.seqNo,
                            ieFlag: row.ieFlag,
                            taskCode: "",
                            groupNo: "",
                            readonly: true,
                          },
                        });
                      }
                    },
                  },
                },
                cellValue
              );
            },
          },
          {
            prop: "invoiceNumber",
            minWidth: "170",
            label: "发票号",
            formatter: (row, column, cellValue, index) => {
              const self = this;
              var isAnyValue = false;
              if (row.invoiceNumber === "" || row.invoiceNumber === null) {
                cellValue = "导入";
                isAnyValue = true;
              }
              return h(
                "a",
                {
                  class: "ckLink",
                  on: {
                    click: function () {
                      if (isAnyValue) {
                        self.handleImport();
                      } else {
                        self.$router.push({
                          path: "/entryInvoiceOrder",
                          query: {
                            seqNo: row.seqNo,
                            ieFlag: row.ieFlag,
                            taskCode: "",
                            groupNo: "",
                            readonly: true,
                          },
                        });
                      }
                    },
                  },
                },
                cellValue
              );
            },
          },
          {
            prop: "tradeCode",
            minWidth: "140",
            label: "收发货人代码",
          },
          {
            prop: "iePortName",
            minWidth: "120",
            label: "进出关别",
          },
          {
            prop: "chkStatusName",
            align: "center",
            minWidth: "100",
            label: "报关状态",
          },
          {
            prop: "reviewrStatus",
            align: "center",
            minWidth: "100",
            label: "复核状态",
            formatter(row, col, value, index) {
              const type = { 2: "success", 3: "danger", 1: "" }[value];
              return value
                ? h("el-tag", { props: { type } }, row.reviewrStatusNm)
                : "";
            },
          },
          {
            prop: "reviewrName",
            minWidth: "100",
            label: "当前复核人员",
          },
          // {
          //   'prop': 'ieFlag',
          //   'minWidth': '100',
          //   'align': 'center',
          //   'formatter': (row, column, cellValue, index) => ({ 'I': '进口', 'E': '出口' }[cellValue] || ''),
          //   'label': '进出口标志',
          // },
          {
            prop: "approveTypeNm",
            label: "审阅状态",
          },
          {
            prop: "approvePer",
            label: "审阅人",
          },
          {
            prop: "approveTime",
            label: "审阅时间",
          },
          {
            prop: "approveNote",
            label: "审阅原因",
          },
          {
            prop: "tradeModeName",
            minWidth: "120",
            label: "监管方式",
          },
          {
            prop: "ieDate",
            minWidth: "100",
            align: "center",
            label: "进出口日期",
          },
          {
            prop: "dclTime",
            minWidth: "100",
            align: "center",
            label: "申报日期",
          },
          {
            prop: "distinatePortName",
            minWidth: "200",
            label: "指运港",
          },
        ],
      },
    };
  },
  computed: {
    queryParam() {
      const metaQuery = this.$route.meta.query || {};
      return {
        userId: this.$store.getters.userId || "",
        sysType: this.$store.getters.sysType || "",
        userToken: this.$store.getters.token || "",
        copGbCode: this.$store.getters.copGbCode || "",
        ieFlag: this.ieFlag || metaQuery.ieFlag || "",
        auth: metaQuery.auth || "",
        noAuth: metaQuery.noAuth || "",
      };
    },
    extraParam() {
      return Object.assign({}, this.formD, {
        sysType: this.queryParam.sysType,
        userId: this.queryParam.userId,
        ieFlag: this.formD["ieFlag"] || this.queryParam.ieFlag,
      });
    },
    tableColumnsPre() {
      return this.tableData.columns.filter((el) => {
        return this.defaultColumnsPre.includes(el.prop);
      });
    },
    tableColumns() {
      return this.tableData.columns.filter((el) => {
        return this.defaultColumns.includes(el.prop);
      });
    },
    tableFormFields() {
      return this.oriData.form.filter((el) => {
        return el.type === "hidden" || this.defaultFormItems.includes(el.name);
      });
    },
    customFormList() {
      return this.oriData.form.filter((el) => {
        return el.type !== "hidden";
      });
    },
    hasAuth() {
      // auth=entrust     entrust:委托
      return (auth) => {
        return (this.queryParam.auth || "").split(",").includes(auth);
      };
    },
    noAuth() {
      // noAuth=entrust     entrust:委托
      return (auth) => {
        return !(this.queryParam.noAuth || "").split(",").includes(auth);
      };
    },
    btnGroup() {
      const disabled = ({ currentRow }) => {
        return !currentRow;
      };

      let arr = [
        { key: "New", label: "新增", type: "primary", icon: "el-icon-plus" },
        {
          key: "EditPre",
          label: "编辑",
          type: "primary",
          icon: "el-icon-edit",
          disabled({ currentRow }) {
            return !(
              currentRow && !(currentRow.taskCode && currentRow.groupNo)
            );
          },
        },
        { key: "SetReview", label: "提转复核", type: "primary", disabled },
        {
          key: "Approve",
          label: "转审",
          type: "primary",
          icon: "el-icon-s-check",
          disabled,
        },
        { key: "Supplement", label: "补充表头信息", type: "primary", disabled },
        {
          key: "SynNoticeArrival",
          label: "同步到货通知",
          type: "primary",
          disabled({ currentRow }) {
            return !(currentRow && currentRow.ieFlag === "I");
          },
        },
        {
          key: "ViewReviewProcess",
          label: "查看复核过程",
          type: "primary",
          icon: "el-icon-s-custom",
          disabled,
        },
        {
          key: "ViewProcess",
          label: "查看单据已处理过程",
          type: "primary",
          icon: "el-icon-s-custom",
          disabled,
        },
        {
          key: "EntryBackFill",
          label: "报关信息回填",
          type: "primary",
          icon: "el-icon-s-custom",
          disabled({ currentRow, selectedRows, list }) {
            return !(
              currentRow &&
              currentRow.chkStatus !== "R" &&
              currentRow.approveType === "2" &&
              currentRow.reviewrStatus === "2"
            );
          },
        },
        {
          key: "ExportExcelPre",
          label: "导出",
          type: "primary",
          icon: "el-icon-download",
          isDropDownBtn: true,
          dropdownList: [
            {
              key: "ExportExcelPre",
              label: "导出Excel",
              type: "primary",
              icon: "el-icon-download",
            },
            {
              key: "ExportExcelAll",
              label: "整单导出Excel",
              type: "primary",
              icon: "el-icon-download",
            },
            { key: "ExportPDFAll", label: "批量导出PDF", type: "primary" },
            {
              key: "ExportPDFZip",
              label: "批量导出多PDF文件",
              type: "primary",
            },
          ],
        },
        {
          key: "ViewReceiptPre",
          label: "查看回执",
          type: "primary",
          icon: "el-icon-s-custom",
          disabled,
        },
        {
          key: "ExceptionView",
          label: "草单对比",
          type: "primary",
          icon: "el-icon-view",
          disabled({ currentRow }) {
            return !(currentRow && (currentRow.seqNo || currentRow.realSeqNo));
          },
        },
        {
          key: "HandApproval",
          label: "手工审批",
          type: "primary",
          icon: "el-icon-s-check",
          disabled,
        },
        {
          key: "StatusQuery",
          label: "报关状态查询",
          type: "primary",
          icon: "el-icon-view",
          disabled,
        },
        { key: "CustomColumns", label: "自定义列表", type: "default" },
      ];
      if (!this.jmEntryInfo) {
        arr = arr.filter((item) => {
          return item.key !== "Supplement";
        });
      }
      if (!this.isHandApproval) {
        arr = arr.filter((item) => {
          return item.key !== "HandApproval";
        });
      }
      return arr;
    },
    btnGroup2() {
      let arr = [
        {
          key: "Edit",
          label: "查阅",
          type: "primary",
          icon: "el-icon-view",
          disabled({ currentRow }) {
            return currentRow && !!(currentRow.taskCode && currentRow.groupNo);
          },
        },
        { key: "SupplementImport", label: "补充导入", type: "primary" },
        { key: "EntryImport", label: "报关单导入", type: "primary" },
        {
          key: "ExportExcelCus",
          label: "导出Excel",
          type: "primary",
          icon: "el-icon-download",
        },
        {
          key: "ExportExcelCusAll",
          label: "整单导出Excel",
          type: "primary",
          icon: "el-icon-download",
        },
        { key: "ExportPDFCusAll", label: "批量导出PDF", type: "primary" },
        { key: "ExportPDFZip", label: "批量导出多PDF文件", type: "primary" },
        {
          key: "ViewReceipt",
          label: "查看回执",
          type: "primary",
          icon: "el-icon-view",
        },
        {
          key: "CancelHandApproval",
          label: "取消审核",
          type: "primary",
          icon: "el-icon-s-check",
        },
        {
          key: "StatusQuery",
          label: "报关状态查询",
          type: "primary",
          icon: "el-icon-view",
          disabled({ currentRow }) {
            return currentRow && !!(currentRow.taskCode && currentRow.groupNo);
          },
        },
        { key: "CustomColumns", label: "自定义列表", type: "default" },
      ];
      if (!this.isHandApproval) {
        arr = arr.filter((item) => {
          return item.key !== "CancelHandApproval";
        });
      }
      return arr;
    },
  },
  methods: {
    fetchDataPre: getPreEntryList,
    fetchData: getEntryList,
    saveSupplementData() {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow();
      this.fromData.oid = currentRow.oid;
      let flag = false;
      for (let key in this.fromData) {
        if (key !== "oid" && this.fromData[key]) {
          flag = true;
          break;
        }
      }
      if (!flag) {
        this.$message.warning("数据不能为空！");
        return;
      }
      request({
        url: "/entry/entry/entryHead/supplementEntryInfo",
        method: "post",
        showErrorMsg: false,
        data: this.fromData,
      }).then((res) => {
        this.dialogSupplementVisible = false;
        this.$message.success("补充成功");
      });
    },
    // 获取自定义列表与查询表单
    getCustomsData() {
      getUserDefinedList().then((res) => {
        if (res.data["ENTRY_COL"] && res.data["ENTRY_COL"].length > 0) {
          this.defaultColumns = res.data["ENTRY_COL"].map((el) => el.conKey);
          this.defaultColumnsPre = res.data["ENTRY_COL"].map((el) => el.conKey);
        }
        if (res.data["ENTRY_CON"] && res.data["ENTRY_CON"].length > 0) {
          this.defaultFormItems = res.data["ENTRY_CON"].map((el) => el.conKey);
        }
      });
    },
    getData(params) {
      if (this.activeName === "pre") {
        this.$refs.vcTableCardPre.query(params);
      } else {
        this.$refs.vcTableCard.query(params);
      }
    },
    handleNew() {
      this.$router.push({
        path: "/entry/EntryInfo",
        query: {
          seqNo: "",
          ieFlag: this.queryParam.ieFlag,
          readonly: false,
          approve: true,
        },
      });
    },
    handleImport() {
      this.dialogImport = true;
    },
    // 导入成功回调
    upLoadCallback() {
      this.dialogImport = false;
      this.$refs.tableCard.query();
    },
    handleSupplementImport() {
      this.dialogSupplementImport = true;
    },
    handleEntryImport() {
      this.dialogEntryImport = true;
    },
    // 导入成功回调
    upLoadSupplementCallback() {
      this.dialogSupplementImport = false;
      this.$refs.tableCard.query();
    },
    upLoadEntryCallback() {
      this.dialogEntryImport = false;
      this.handleQuery();
    },
    handleEditPre() {
      // reviewrStatus(复核状态) = 1:待复核（不可编辑,不可申报）, 2:已复核（不可编辑,可以申报）, 3:退复核（可编辑,不可申报）, 4:已申报（不可编辑,不可申报）
      const preRow = this.$refs.vcTableCardPre.getCurrentRow();
      this.doEditRow(preRow);
    },
    handleEdit() {
      const row = this.$refs.vcTableCard.getCurrentRow();
      this.doEditRow(row);
    },
    doEditRow(row) {
      this.$router.push({
        path: "/entry/EntryInfo",
        query: {
          seqNo: row.seqNo,
          ieFlag: row.ieFlag,
          chkStatus: row.chkStatus,
          uploadable: !["1", "3", "4"].includes(row.reviewrStatus),
          readonly:
            ["1", "2", "4"].includes(row.reviewrStatus) ||
            ["1", "2"].includes(row.approveType) ||
            row.agentCode !== this.$store.getters.userInfo.inputCopNo,
          approve:
            row.tradeCode === this.$store.getters.userInfo.inputCopNo &&
            ["1"].includes(row.approveType) &&
            row.agentCode !== this.$store.getters.userInfo.inputCopNo,
        },
      });
    },

    showEntryerInfo() {
      this.$router.push({
        path: "/entrySignList",
        query: {
          sysType: this.queryParam.sysType,
          userId: this.queryParam.userId,
          userToken: this.queryParam.userToken,
        },
      });
    },
    resetFiled() {
      this.$refs.vcDynamicForm.resetForm();
    },
    handleViewReceiptPre() {
      const row = this.$refs.vcTableCardPre.getCurrentRow();
      this.$refs.vcReceiptView.open(row.seqNo, row.dclTime);
    },
    handleViewReceipt() {
      const row = this.$refs.vcTableCard.getCurrentRow();
      this.$refs.vcReceiptView.open(row.seqNo, row.dclTime);
    },
    handleHandApproval() {
      const row = this.$refs.vcTableCardPre.getCurrentRow();
      this.$refs.vcHandApproval.open(row);
    },
    handleHandApprovalDone() {
      this.handleQuery();
    },
    handleCancelHandApproval() {
      const row = this.$refs.vcTableCard.getCurrentRow();
      if (row.dataFrom === "A" || row.dataFrom === "B" || !row.dataFrom) {
        const typeStr = row.dataFrom === "A" || !row.dataFrom ? "申报" : "同步";
        this.$message.warning(`该报关单是${typeStr}数据，不允许取消！`);
        return;
      }
      cancelApply(row.oid).then((res) => {
        if (res.code === 1) {
          this.$message.success("取消审核成功！");
          this.handleQuery();
        }
      });
    },
    handleTabClick(v) {
      this.handleQuery();
    },
    handleQuery() {
      this.$refs.vcDynamicForm.submit().then((params) => {
        this.formD = params;
        this.getData(this.formD);
      });
      this.$refs.xCollapseCard.visible = false;
    },
    handleExportExcelPre() {
      this.exportExcel();
    },
    handleApprove() {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow();
      if (!currentRow) {
        this.$message.warning("请选择一条数据！");
        return;
      }
      if (currentRow.approveType === "1" || currentRow.approveType === "2") {
        this.$message({
          message: "请选择未提交货代/报关行的数据！",
          type: "warning",
        });
        return;
      }
      if (currentRow.agentCode !== this.$store.getters.userInfo.inputCopNo) {
        this.$message({
          message: "请选择申报企业的数据！",
          type: "warning",
        });
        return;
      }
      if (currentRow.reviewrStatus === "2") {
        updateEntryHeadApprove(currentRow.oid).then((res) => {
          if (res.code === 1) {
            this.$message.success("转审成功");
            this.$refs.vcTableCardPre.query();
          } else {
            this.$message.warning(res.data.message);
          }
        });
      } else {
        this.$message.warning("提转复核通过后才能转审!");
      }
    },
    handleExportExcelCus() {
      this.exportExcel("cus");
    },
    handleExportExcelAll() {
      this.exportExcel("all");
    },
    handleExportExcelCusAll() {
      this.exportExcel("all");
    },
    handleExportPDFAll() {
      this.exportPDFList();
    },
    handleExportPDFCusAll() {
      this.exportPDFList();
    },
    handleExportPDFZip() {
      this.exportPDFList(true);
    },
    handleViewProcess() {
      const row = this.$refs.vcTableCardPre.getCurrentRow();
      if (row) {
        if (["1", "2", "3"].includes(row.reviewrStatus)) {
          this.etpsPreentNo = row.etpsPreentNo; // 业务单据编号
          getReviewLog({ billNo: row.etpsPreentNo }).then((res) => {
            if (res.data.length === 0) {
              this.$message.warning("无相关单据处理过程！");
            } else {
              this.visibleDialogProcess = true;
            }
          });
        } else {
          this.$message.warning("未提转复核!");
        }
      }
    },
    handleViewReviewProcess() {
      const row = this.$refs.vcTableCardPre.getCurrentRow();
      if (row) {
        if (["1", "2", "3"].includes(row.reviewrStatus)) {
          this.oid = row.oid;
          this.visibleDialogReviewProcess = true;
        } else {
          this.$message.warning("未提转复核!");
        }
      }
    },
    handleSynNoticeArrival() {
      const row = this.$refs.vcTableCardPre.getCurrentRow();
      synNoticeArrival(row.oid).then((res) => {
        if (res) {
          this.exportExcelloading = false;
          this.$message.success(res.message);
        }
      });
    },
    handleEntryBackFill() {
      const row = this.$refs.vcTableCardPre.getCurrentRow();
      if (row && row.chkStatus !== "R" && row.approveType === "2") {
        this.$refs.vcDialogEntryBackFill.open(row);
      }
    },
    exportPDFList(isFiles) {
      let list = [];
      let seqNoList = [];
      if (this.activeName === "pre") {
        list = this.$refs.vcTableCardPre.list;
      } else {
        list = this.$refs.vcTableCard.list;
      }
      if (list.length === 0) {
        this.$message("暂无数据！");
        return;
      }
      this.$confirm("是否导出当前页面的所有报关单数据？", "提示", {
        type: "warning",
      }).then(() => {
        list.map((item) => {
          seqNoList.push(item.seqNo);
        });
        this.exportExcelloading = true;
        if (!isFiles) {
          exportPDFByList(seqNoList).then((res) => {
            if (res) {
              this.exportExcelloading = false;
              this.$message.success("导出完成");
            }
          });
        } else {
          exportPDFZipByList(seqNoList).then((res) => {
            if (res) {
              this.exportExcelloading = false;
              this.$message.success("导出完成");
            }
          });
        }
      });
    },
    exportExcel(key) {
      this.$refs.vcDynamicForm.submit().then((params) => {
        this.formD = {
          ...this.extraParam,
          ...params,
        };
        this.exportExcelloading = true;
        if (key === "cus") {
          exportCusExcel(this.formD)
            .then((res) => {
              if (res) {
                this.exportExcelloading = false;
                this.$message.success("导出完成");
              }
            })
            .catch((e) => {
              this.exportExcelloading = false;
            });
        } else if (key === "all") {
          let params = {
            ...this.formD,
            tabType: this.activeName === "pre" ? 2 : 1,
          };
          exportExcelAll(params).then((res) => {
            if (res) {
              this.exportExcelloading = false;
              this.$message.success("导出完成");
            }
          });
        } else {
          exportExcel(this.formD)
            .then((res) => {
              if (res) {
                this.exportExcelloading = false;
                this.$message.success("导出完成");
              }
            })
            .catch((e) => {
              this.exportExcelloading = false;
            });
        }
      });
    },
    // handleSetReview () {
    //   const currentRow = this.$refs.vcTableCardPre.getCurrentRow()
    //   if (!currentRow) {
    //     this.$message.warning('请选择一条数据！')
    //     return
    //   }
    //   // 增加HS编码涉证的提示预警功能
    //   let seqNo = currentRow.seqNo
    //   checkHSCode({ seqNo }).then(res => {
    //     if (res.code === 1) {
    //       if (res.data.certCode) { // 如果返回有certCode，就提示预警
    //         this.$confirm('缺少' + res.data.certCode + '，请补充后再提转复核!', '提示', {
    //           confirmButtonText: '继续',
    //           cancelButtonText: '取消',
    //           type: 'warning',
    //         }).then(() => {
    //           this.submitReviewCheck(currentRow)
    //         }).catch(() => {
    //           console.log('user cancel')
    //         })
    //       } else {
    //         console.log('certCode is null')
    //         this.submitReviewCheck(currentRow)
    //       }
    //     } else {
    //       this.$message.warning('HS编码涉证预警请求失败!')
    //     }
    //   })
    // },
    async handleSetReview() {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow();
      if (!currentRow) {
        this.$message.warning("请选择一条数据！");
        return;
      }
      let seqNo = currentRow.seqNo;

      try {
        // 增加HS编码涉证的提示预警功能
        const res = await checkHSCode({ seqNo });
        if (res.data.certCode) {
          // 如果返回有certCode，就提示预警
          await this.$confirm(
            "缺少" + res.data.certCode + "，请补充后再提转复核!",
            "提示",
            {
              confirmButtonText: "继续",
              cancelButtonText: "取消",
              type: "warning",
            }
          );
        }

        // 申报单价预警
        const res2 = await checkDeclPrice({ seqNo });
        if (res2.data) {
          // 如果返回有errMsg，就提示预警
          await this.$confirm(res2.data, "提示", {
            confirmButtonText: "继续",
            cancelButtonText: "取消",
            type: "warning",
            dangerouslyUseHTMLString: true,
          });
        }

        this.submitReviewCheck(currentRow);
      } finally {
      }
    },

    submitReviewCheck(currentRow) {
      if (!["1", "2", "4"].includes(currentRow.reviewrStatus)) {
        if (currentRow.agentCode === this.$store.getters.userInfo.inputCopNo) {
          if (!currentRow.approveType || currentRow.approveType === "3") {
            // this.dialogReviewSettingVisible = true
            this.dialogReviewSettingNodeVisible = true;
          } else {
            this.$message.warning("已转审不能提转复核!");
          }
        } else {
          this.$message.warning("申报单位才能提转复核!");
        }
      } else {
        this.$message.warning("不能重复提转复核!");
      }
    },

    handleActions(key, row) {
      this[`handle${key}`](row);
    },
    handleSupplement() {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow();
      if (!currentRow) {
        this.$message.warning("请选择一条数据！");
        return;
      }
      if (!currentRow.reviewrStatus) {
        this.$message.warning("该功能仅限复核流程内的数据！");
        return;
      }
      this.dialogSupplementVisible = true;
      getEntryInfo(currentRow.seqNo).then((res) => {
        if (res.data) {
          for (let key in this.fromData) {
            this.fromData[key] = res.data.entryHead[key];
          }
        }
      });
    },
    // 自定义表单
    handleCustomForm() {
      this.dialogFormVisible = true;
    },
    // 自定义列表
    handleCustomColumns() {
      this.dialogColumnsVisible = true;
    },
    // 保存自定义表单
    handleCustomFormSave(v, done) {
      setUserDefinedList({
        conType: "ENTRY_CON",
        conKeyArray: v,
      }).then(() => {
        this.$message.success("保存成功!");
        this.getCustomsData();
        this.getData();
        done();
      });
    },
    // 保存自定义列表
    handleCustomColumnsSave(v, done) {
      setUserDefinedList({
        conType: "ENTRY_COL",
        conKeyArray: v,
        personOrOrg: false,
      }).then(() => {
        this.$message.success("保存成功!");
        this.getCustomsData();
        done();
      });
    },
    // 保存提转复核
    handleReviewSettingSave(row, done) {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow();
      referralReview({
        billNo: currentRow.etpsPreentNo, // 业务单编号
        billOid: currentRow.oid, // 业务单OID
        decDate: currentRow.createTime, // 录入日期
        decName: currentRow.createName, // 申请人名称
        decUserid: currentRow.createBy, // 申请人ID
        parentoid: row.parentoid, // 流程oid
        nodeOid: row.nodeOid,
        reviewrType: currentRow.ieFlag === "I" ? "2" : "4", // 复核类型
        reviewrId: row.reviewrId,
        reviewrLevel: row.reviewrLevel,
      })
        .then(() => {
          done();
          this.$message.success("提转复核成功!");
          this.handleQuery();
        })
        .catch(() => {
          done(true);
        });
    },
    // 草单对比
    handleExceptionView() {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow();
      this.$router.push({
        path: "/rep/exceptionEntry/ExceptionEntryDetail",
        query: {
          seqNo: currentRow.seqNo,
          seqNoCus: currentRow.realSeqNo,
          readonly: true,
        },
      });
    },

    // 报关状态查询
    handleStatusQuery() {
      const row =
        this.$refs[
          this.activeName === "pre" ? "vcTableCardPre" : "vcTableCard"
        ].getCurrentRow();
      console.log("row", row);
      this.$refs.vcDialogStatusQuery.open(row.seqNo);
    },
  },
  created() {
    this.getCustomsData();
    getCodCusSystemParameter("handApproval").then((res) => {
      this.isHandApproval = (res.data || {}).setupValue === "Y";
    });
    getCodCusSystemParameter("jmEntryInfo").then((res) => {
      this.jmEntryInfo = (res.data || {}).setupValue === "Y";
    });
  },
  mounted() {
    this.handleQuery();
  },
};
</script>
<style lang="scss" scoped>
@import "~@/styles/variables.scss";

.ckLink {
  color: $--color-primary;
  text-decoration: $--color-primary;
}

.x-header-inner {
  display: flex;
  align-items: center;

  .extra {
    margin-left: auto;
  }
}
</style>
