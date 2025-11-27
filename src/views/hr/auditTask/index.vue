<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="!infoPageVisible">
        <div class="formBox topForm">
          <x-collapse-card title="历史审批记录" :default-visible="true">
            <el-form ref="form" :model="form" label-width="100px" size="small">
              <el-row>
                <el-col :span="6">
                  <el-form-item label="单据类型" prop="docType">
                    <el-select v-model="form.docType">
                      <el-option :label="option.codeValue" :value="option.codeId"
                        v-for="(option,index) in selectData.docTypeList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="月份" prop="month1">
                    <el-input v-model.trim="form.month1"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="员工" prop="employeeName">
                    <el-input v-model.trim="form.employeeName"></el-input>
                  </el-form-item>
                </el-col>
                <el-col 
                  :class="this.form.auditStatus === 'Y' || this.form.auditStatus === 'Y2' 
                  || this.form.auditStatus === 'YS' ? 'font-color-blue' 
                  : this.form.auditStatus === 'N' ? 'font-color-red' 
                  : ''"
                  :span="6">
                  <el-form-item label="审批状态" prop="auditStatus">
                    <el-select v-model="form.auditStatus">
                      <el-option :label="option.codeValue" :value="option.codeId"
                        v-for="(option,index) in selectData.auditStatusList" :key="index">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row style="text-align: right">
                <el-button @click="getData" type="primary" size="small">搜索</el-button>
                <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
              </el-row>
            </el-form>
          </x-collapse-card>
        </div>
        <table-card :cellStyle="cellStyles" ref="tableCard" class="x-table-card--normal" border stripe size="small" :extraParam="form"
          :extraBtns="extraBtns" @extraBtnAction="handleToolBtnClick" @currentChange="handleCurrentChange"
          :btnGroup="btnGroup" row-class-name="text-center" header-cell-class-name="text-center"
          actionColumnWidth="160px" :columns="columns" height="360" :getList="fetchData" @action="handleActions">
        </table-card>
      </div>
    </transition>
    <transition name="slide" mode="out-in">
      <employee-schedule-info @handleCancel="handleCancelSchedule" v-if="employeeScheduleVisible"
        :oid="employeeScheduleOid" :optype="optype" />
    </transition>
    <transition name="slide" mode="out-in">
      <employee-assessment-info @handleCancel="handleCancelAssessment" v-if="employeeAssessmentVisible"
        :oid="employeeAssessmentOid" :optype="optype" />
    </transition>
    <transition name="slide" mode="out-in">
      <assessment-appeal-info @handleCancel="handleCancelAppeal" v-if="assessmentAppealVisible"
        :oid="assessmentAppealOid" :optype="optype" />
    </transition>
    <transition name="slide" mode="out-in">
      <gz-voucher-info @handleCancel="handleCancelGzVoucher" v-if="gzVoucherVisible"
        :oid="gzVoucherOid" :optype="optype" />
    </transition>
    <transition name="slide" mode="out-in">
      <annual-assessment-info @handleCancel="handleCancelAnnual" v-if="annualAssessmentVisible"
        :oid="annualAssessmentOid" :optype="optype" />
    </transition>
    <transition name="slide" mode="out-in">
      <hr360-assessment-employee-info @handleCancel="handleCancelAssessmentEmployee" v-if="assessmentEmployeeVisible"
        :oid="assessmentEmployeeOid" :optype="optype" />
    </transition>
    <transition name="slide" mode="out-in">
      <annual-assessment-voucher-info @handleCancel="handleCancelAnnualAssessmentVoucher" v-if="annualAssessmentVoucherVisible"
        :oid="annualAssessmentVoucherOid" :optype="optype" />
    </transition>
    <transition name="slide" mode="out-in">
      <annual-assessment-distribution-info @handleCancel="handleCancelAnnualAssessmentDistribution" v-if="annualAssessmentDistributionVisible"
        :oid="annualAssessmentDistributionOid" :optype="optype" />
    </transition>
  </the-page>
</template>
<script> 
  import * as api from "@/api/hr/hrFileProcessController.js";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import EmployeeScheduleInfo from "./auditEmployeeSchedule/EmployeeScheduleInfo";
  import EmployeeAssessmentInfo from "./auditEmployeeAssessment/EmployeeAssessmentInfo";
  import AssessmentAppealInfo from "./auditAssessmentAppeal/AssessmentAppealInfo";
  import gzVoucherInfo from "./auditGzVoucher/gzVoucherInfo";
  import AnnualAssessmentInfo from "./auditAnnualAssessment/AnnualAssessmentInfo";
  import Hr360AssessmentEmployeeInfo from "./auditAssessmentEmployee/Hr360AssessmentEmployeeInfo";
  import AnnualAssessmentVoucherInfo from "./auditAnnualAssessmentVoucher/AnnualAssessmentVoucherInfo";
  import AnnualAssessmentDistributionInfo from "./auditAnnualAssessmentDistribution/AnnualAssessmentDistributionInfo";
  import { mapGetters } from "vuex";
  import { auditStatusFormat } from '@/utils'
  import { cellStyle } from '@/utils/cellStyle'

  export default {
    name: "auditTask",
    components: {
      EmployeeScheduleInfo,
      EmployeeAssessmentInfo,
      AssessmentAppealInfo,
      gzVoucherInfo,
      AnnualAssessmentInfo,
      Hr360AssessmentEmployeeInfo,
      AnnualAssessmentVoucherInfo,
      AnnualAssessmentDistributionInfo,
    },
    data() {
      const h = this.$createElement;
      return {
        form: {
          docType: "",
          year1: null,
          month1: null,
          employeeName: '',
          auditStatus: '',
        },
        queryParams: {
          ownerId: "",
        },
        selectData: {
          type: Object,
          defalut: () => ({
            docTypeList: { type: Array, default: () => [] }, // 单据列表
            auditStatusList: { type: Array, default: () => [] }, // 审批状态列表
          }),
        },
        infoForm: {
          reviewrType: "",
          status: "A",
        },
        optype: "add",
        // acctBook: "",
        employeeScheduleOid: "",
        employeeAssessmentOid: "",
        assessmentAppealOid: "",
        annualAssessmentOid: "",
        assessmentEmployeeOid: "",
        annualAssessmentVoucherOid: "",
        annualAssessmentDistributionOid: "",
        gzVoucherOid: "",
        infoPageVisible: false,
        employeeScheduleVisible: false,
        employeeAssessmentVisible: false,
        assessmentAppealVisible: false,
        annualAssessmentVisible: false,
        annualAssessmentVoucherVisible: false,
        annualAssessmentDistributionVisible: false,
        assessmentEmployeeVisible: false,
        gzVoucherVisible: false,
        reviewrStatusList: [],
        reviewrTypeList: [],
        currentRole: {},
        userDialog: false,
        menuDialog: false,
        extraBtns: [
          { key: "View", label: "查阅", type: "primary", icon: "el-icon-view", isShowBtn: true },
        ],
        btnGroup: "refresh",
        columns: [
          {
            prop: "auditDate",
            label: "审批日期",
            align: "center",
            minWidth: "120px;",
          },
          {
            prop: "auditStatus",
            label: "审批状态",
            align: "center",
            formatter(row) {
              return row.auditStatus == "D"
                ? "未申请审批"
                : row.auditStatus == "S"
                  ? "已申请"
                  : row.auditStatus == "D1"
                    ? "审批后修改"
                    : row.auditStatus == "UP"
                      ? "上报"
                      : row.auditStatus == "Y"
                        ? "确认"
                        : row.auditStatus == "Y2"
                          ? "确认(无需审批)"
                          : row.auditStatus == "N"
                            ? "驳回"
                            : "未申请审批";
            },
            minWidth: "120px;",
          },
          {
            prop: "docTitle",
            label: "单据类型",
            align: "center",
            minWidth: "120px;",
          },
          {
            prop: "year1",
            label: "年度",
            align: "center",
            minWidth: "120px;",
          },
          {
            prop: "month1",
            label: "月度",
            align: "center",
            minWidth: "120px;",
          },
          {
            prop: "employeeName",
            label: "员工",
            align: "center",
            minWidth: "120px;",
          },
          {
            prop: "auditName",
            label: "审批人",
            align: "center",
            minWidth: "120px;",
          }
        ],
        rowData: {},
      };
    },
    methods: {
      cellStyles: cellStyle,
      fetchData: api.getUserTaskList,
      closeUserDialog() {
        this.userDialog = false;
      },
      closeMenuDialog() {
        this.menuDialog = false;
      },
      handleActions(key, row) {
        this["handle" + key](row);
      },
      getData() {
        this.$refs.tableCard.query();
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({ codeName: "docType" }),
          selectApi.getStandardCode({ codeName: "auditStatus" }),
          //  api.getAcctBookList(),
        ]);
        this.selectData = {
          docTypeList: results[0].data,
          auditStatusList: results[1].data,
          //  ztList: results[1].data,
        };
      },
      resetForm() {
        this.$refs.form.resetFields();
      },
      // 新增
      showInfoPage(key) {
        console.log(this.rowData.docType);
        if (!this.rowData.oid) {
          this.$alert("请选择一条数据", "提示", {
            confirmButtonText: "确定",
            type: 'warning'
          })
          return;
        } else if (this.rowData.docType === "employeeSchedule") {
          this.employeeScheduleOid = this.rowData.docEntry;
          this.optype = key;
          this.employeeScheduleVisible = true;
          this.infoPageVisible = true;
        } else if (this.rowData.docType === "employeeAssessment") {
          this.employeeAssessmentOid = this.rowData.docEntry;
          this.optype = key;
          this.employeeAssessmentVisible = true;
          this.infoPageVisible = true;
        } else if(this.rowData.docType === "assessmentAppeal") {
          this.assessmentAppealOid = this.rowData.docEntry;
          this.optype = key;
          this.assessmentAppealVisible = true;
          this.infoPageVisible = true;
        } else if(this.rowData.docType === "annualAssessment") {
          this.annualAssessmentOid = this.rowData.docEntry;
          this.optype = key;
          this.annualAssessmentVisible = true;
          this.infoPageVisible = true;
        } else if(this.rowData.docType === "assessmentEmployee") {
          this.assessmentEmployeeOid = this.rowData.docEntry;
          this.optype = key;
          this.assessmentEmployeeVisible = true;
          this.infoPageVisible = true;
        } else if(this.rowData.docType === "annualAssessmentVoucher") {
          this.annualAssessmentVoucherOid = this.rowData.docEntry;
          this.optype = key;
          this.annualAssessmentVoucherVisible = true;
          this.infoPageVisible = true;
        } else if(this.rowData.docType === "annualAssessmentDistribution") {
          this.annualAssessmentDistributionOid = this.rowData.docEntry;
          this.optype = key;
          this.annualAssessmentDistributionVisible = true;
          this.infoPageVisible = true;
        } else {
          this.gzVoucherOid = this.rowData.docEntry;
          this.optype = key;
          this.gzVoucherVisible = true;
          this.infoPageVisible = true;
        }
      },
      handleCancelAssessment(e) {
        this.infoPageVisible = e;
        this.employeeAssessmentVisible = e;
      },
      handleCancelSchedule(e) {
        this.infoPageVisible = e;
        this.employeeScheduleVisible = e;
      },
      handleCancelAppeal(e) {
        this.infoPageVisible = e;
        this.assessmentAppealVisible = e;
      },
      handleCancelGzVoucher(e) {
        this.infoPageVisible = e;
        this.gzVoucherVisible = e;
      },
      handleCancelAnnual(e) {
        this.infoPageVisible = e;
        this.annualAssessmentVisible = e;
      },
      handleCancelAssessmentEmployee(e) {
        this.infoPageVisible = e;
        this.assessmentEmployeeVisible = e;
      },
      handleCancelAnnualAssessmentVoucher(e) {
        this.infoPageVisible = e;
        this.annualAssessmentVoucherVisible = e;
      },
      handleCancelAnnualAssessmentDistribution(e) {
        this.infoPageVisible = e;
        this.annualAssessmentDistributionVisible = e;
      },
      handleToolBtnClick(key) {
        this.showInfoPage(key);
      },
      handleCurrentChange(row) {
        this.rowData = row;
      },
    },
    computed: {
      ...mapGetters(["userInfo"]),
    },
    created() {
      this.form.userId = this.userInfo.userId;
      this.getSelectData();
    },
    // 缓存触发时对table重排避免布局错乱bug
    activated() {
      if (this.$refs.tableCard) {
        this.$refs.tableCard.doLayout();
      }
    },
  };
</script>
<style lang="scss" scoped>
  .success-span {
    color: #67c23a;
  }

  .danger-span {
    color: #f56c6c;
  }

  .slide-enter-active,
  .slide-leave-active {
    transition: all 0s;
  }

  .slide-enter,
  .slide-leave-active {
    opacity: 0;
    transform: translate3d(20px, 0, 0);
  }
</style>