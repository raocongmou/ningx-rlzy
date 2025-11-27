<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-审批记录-月度计划</span>
        <div>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        size="small" label-width="120px">
        <el-row :gutter="0">
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input v-model="infoForm.year1" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="month1" label="月度">
              <el-input v-model="infoForm.month1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="员工姓名" prop="employeeName">
              <el-input v-model="infoForm.employeeName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门名称" prop="deptName">
              <el-input disabled v-model="infoForm.deptName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="0">
          <el-col :span="6">
            <el-form-item label="岗位" prop="post">
              <el-input disabled v-model="infoForm.post"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item prop="docTitle" label="备注">
              <el-input v-model="infoForm.docTitle"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="0">
          <el-col :span="6">
            <el-form-item prop="auditDate" label="审批时间">
              <el-date-picker value-format="yyyy-MM-dd" placeholder="请选择日期时间" v-model="infoForm.auditDate" type="date"
                disabled>
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col 
            :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2' 
            || this.infoForm.auditStatus === 'YS' ? 'font-color-blue' 
            : this.infoForm.auditStatus === 'N' ? 'font-color-red' 
            : ''"
            :span="6">
            <el-form-item prop="auditStatus" label="审批状态">
              <el-select v-model="infoForm.auditStatus" disabled>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option,index) in selectData.auditStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="table-box detailForm" style="margin-top: 0px">
      <el-table :data="infoForm.lastItems" highlight-current-row :show-header="true" size="mini" style="width: 100%"
        ref="detailForm" @current-change="currentChange">
        <el-table-column label="上月计划明细" align="center">
          <template slot="header">
            <div class="header-div">
              <!-- <span class="text">
                <span class="btn add" @click="addLastDetail">新增</span>
                <span class="btn" @click="copyLastDetail">复制</span>
                <span class="btn" @click="deleteLastDetail">删除</span>
                <span class="btn" @click="clearLastDetail">清空</span>
              </span> -->
              <p>上月重点工作完成情况</p>
            </div>
          </template>
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
      </el-table>
      <el-table :data="infoForm.thisItems" highlight-current-row :show-header="true" size="mini" style="width: 100%"
        ref="detailForm" @current-change="currentChange">
        <el-table-column label="本月计划明细" align="center">
          <template slot="header">
            <div class="header-div">
              <!-- <span class="text">
                <span class="btn add" @click="addThisDetail">新增</span>
                <span class="btn" @click="copyThisDetail">复制</span>
                <span class="btn" @click="deleteThisDetail">删除</span>
                <span class="btn" @click="clearThisDetail">清空</span>
              </span> -->
              <p>本月重点工作计划</p>
            </div>
          </template>
          <el-table-column v-for="col in detailDataThis.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
      </el-table>
    </div>
    <!-- 审批意见 -->
    <!-- <div class="el-dialog-div2">
      <el-dialog :visible.sync="auditMemoDialog" width="200px">
        <el-button type="primary" size="small" @click="doApply">确认</el-button>
        <el-button type="primary" size="small" @click="doBack">驳回</el-button>
        <el-button @click="backAuditMemo" type="defalut" size="small">返回</el-button>
        <el-form>
          <el-row>
            <el-col :span="24">
              <el-form-item prop="auditMemo" label="审批意见">
                <el-input type="textarea" v-model="auditForm.auditMemo" @change="auditMemoChange" maxlength="255">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-dialog>
    </div> -->
    <!-- 审批情况 -->
    <!-- <div class="el-dialog-div3">
      <el-dialog :visible.sync="auditProcessDialog" width="200px">
        <table-card 
        :cell-style="cellStyles" 
        class="x-table-card--normal" 
        border 
        stripe 
        size="small" 
        :extraParam="form" 
        btnGroup="refresh"
        row-class-name="text-center" 
        header-cell-class-name="text-center" 
        actionColumnWidth="80"
        :columns="auditMemoColumns" 
        :getList="fetchData" 
        />
      </el-dialog>
    </div> -->
  </div>
</template>
<script>
  import {
    getEmployeeAssessmentInfo,
    addEmployeeAssessment,
    updateEmployeeAssessment,
    getPostList,
    fileApply,
    fileAudit,
    fileAuditFail
  } from "@/api/hr/hrEmployeeScheduleController";
  import {
    getAssessmentStandardList2,
    delAssessmentStandard,
    getAssessmentStandardListByPost
  } from "@/api/hr/hrEmployeeScheduleController";
  // 获取员工信息取回post和deptName
  import { getEmployeeList as getEmployeeListByName, getEmployeeInfo } from "@/api/hr/hrEmployeeController";
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";

  import detailData from "./EmployeeAssessmentDetailData.js";
  import detailDataThis from "./EmployeeAssessmentDetailDataThis.js";
  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";
  import { cellStyle } from "@/utils/cellStyle";
  import Vue from "vue";
  import changeAuditStatus from './changeAuditStatus';

  export default {
    name: "EmployeeScheduleInfo",
    props: {
      oid: {
        type: String,
        default: "",
      },
      optype: {
        type: String,
        default: "",
      },
      parentEmployeeId: {
        type: String,
        default: "",
      },
      parentDeptId: {
        type: String,
        default: "",
      },
      parentDeptName: {
        type: String,
        default: "",
      },
      parentPost: {
        type: String,
        default: "",
      },
      parentEmployeeName: {
        type: String,
        default: "",
      },
    },
    data() {
      return {
        auditMemo: "",
        auditProcessDialog: false,
        auditMemoDialog: false,
        // 审批意见
        auditForm: {
          auditMemo: ""
        },
        form: {
          docEntry: "",
          docType: ""
        },
        confirmDis: false,
        doId: "",
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          })
        },
        selectedRow: [],
        assessmentDialog: false,
        detailData: detailData(this),
        detailDataThis: detailDataThis(this),
        currentRowKey: null,
        baseDetail: {
          id: "",
          docEntry: "",//单据主键
          serialNo: null,//序号
          scheduleType: "",//this本月/last上月(计划类型)
          scheduleName: "",//工作任务项
          content: "",//完成情况
          incompleteReason: "",//未完成原因
          responsiblePerson: "",//负责人
          estimateTime: "",//预计完成时候
          coordination: "",//需协调配合项
          remark: "",//备注
        },
        // 主表
        infoForm: {
          docEntry: "", //单据号
          docNo: "", //单据号
          docTitle: "", //备注
          deptId: "", //部门
          deptName: "", //部门名称
          employeeId: null, //员工
          employeeName: "", //员工姓名
          post: "", //岗位
          year1: null, //考核年度
          month1: null, //考核月份
          auditBy: "",//审批人
          auditName: "",//审批人
          auditDate: "",//审批时间
          auditStatus: "",//审批状态
          createBy: "", //创建人
          createName: "", //创建人
          createTime: "", //创建时间
          updateBy: "", //更新人
          updateName: "", //更新人
          updateTime: "", //更新时间
          fromDate: "", //
          toDate: "", //
          remake: "",
          userId: "",
          oid: "", //
          lastItems: [], //
          thisItems: [], //
        },
        filterForm: {
          post: '',
          itemType: ''
        },
        infoType: this.optype,
        rules: {
        },
        thisDetailFormRules: {
          scheduleName: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入工作计划",
              trigger: "blur",
            },
            { max: 30, message: "工作计划最大输入长度为30字符", trigger: "blur" },
          ],
          estimateTime: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入预计完成时候",
              trigger: "blur",
            },
            { max: 30, message: "预计完成时候最大输入长度为30字符", trigger: "blur" },
          ],
        },
        lastDetailFormRules: {
          scheduleName: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入工作任务项",
              trigger: "blur",
            },
            { max: 30, message: "工作任务项最大输入长度为30字符", trigger: "blur" },
          ],
          content: [
            {
              validator: this.validateCommon,
              required: true,
              message: "请输入完成情况",
              trigger: "blur",
            },
            { max: 30, message: "完成情况最大输入长度为30字符", trigger: "blur" },
          ],
        },
        stepList: [],
        // 考核项目路由字段
        columns: [
          {
            label: "行号",
            type: "index",
            minWidth: "80",
            align: "center"
          },
          {
            prop: "itemType",
            label: "项目类型",
            minWidth: "80",
            align: "center",
            formatter(row) { return row.itemType === "KPI" ? "KPI" : row.itemType === "KPA" ? "KPA" : null }
          },
          {
            prop: "itemName",
            label: "项目名称",
            minWidth: "180",
            width: '180px',
            align: "center"
          },
          {
            prop: "assessmentMode",
            label: "计算方式",
            minWidth: "150",
            align: "center"
          },
          {
            prop: "description",
            label: "项目界定",
            minWidth: "150",
            align: "center"
          },
          {
            prop: "content",
            label: "考核标准",
            minWidth: "350",
            align: "center"
          },
          {
            prop: "weight",
            label: "分值建议",
            minWidth: "60",
            align: "center"
          },
          {
            prop: "dataSource",
            label: "数据来源",
            minWidth: "150",
            align: "center"
          },
          {
            prop: "remark",
            label: "备注",
            minWidth: "150",
            align: "center"
          }
        ],
        auditMemoColumns: [
          {
            prop: "auditName",
            label: "申请/审批人",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "taskName",
            label: "申请/审批流程",
            minWidth: "100",
            align: "center",
          },
          {
            prop: "auditStatus",
            label: "状态",
            minWidth: "110",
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
                        : row.auditStatus == "N"
                          ? "驳回"
                          : "未申请审批";
            },
          },
          {
            prop: "auditDate",
            label: "审批时间",
            minWidth: "120",
            align: "center",
          },
          {
            prop: "actorId",
            label: "节点",
            minWidth: "60",
            align: "center",
          },
          {
            prop: "auditMemo",
            label: "审批意见",
            minWidth: "6000",
            align: "left",
          },

        ],
      };
    },
    created() {
      this.getEmployeeData();
      this.infoForm.employeeName = this.userInfo.realName;
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      this.infoForm.month1 = dateFormat(new Date(), "MM");
      this.form.docEntry = this.oid;
      this.form.docType = "employeeSchedule";
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅", Audit: "审批", Copy: "复制" }[this.infoType] || "";
      },
      // 驳回或确认按钮必须是申请状态为已申请状态才能点击
      isConfirmDisabled() {
        return this.infoForm.auditStatus !== "S";
      },
      isShowApplyBtn() {
        if (this.infoType === "Add" || this.infoType === "audit") {
          return false;
        } else {
          return true;
        }
      },
      applyDisabled() {
        if (this.infoForm.auditStatus !== "D" && this.infoForm.auditStatus !== "N") {
          return true;
        } else if(this.infoForm.auditBy === this.userInfo.userId && this.infoForm.auditStatus === "N") {
          return true;
        } else {
          return false;
        }
      }
    },
    mounted() {
      this.getData();
      this.getSelectData();
    },
    methods: {
      cellStyles: cellStyle,
      fetchData: getfileTaskList,
      addAuditProcess() {
        this.auditProcessDialog = true;
      },
      // 审批意见弹窗
      addAuditMemo() {
        this.auditMemoDialog = true;
      },
      backAuditMemo() {
        this.auditMemoDialog = false;
      },
      auditMemoChange(val) {
        this.auditMemo = val;
      },
      //确认
      async doApply() {
        const res = await getUserTaskInfo({
          docType: 'employeeSchedule',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否确认员工' + this.infoForm.employeeName + '的申请？',
            '确认', { type: 'warning' })
            .then(() => {
              this.doAudit(res.data[0].id, this.auditMemo);
            }).catch(() => { })
        }
      },
      //否认
      async doBack() {
        const res = await getUserTaskInfo({
          docType: 'employeeSchedule',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否驳回员工' + this.infoForm.employeeName + '的申请？',
            '驳回', { type: 'warning' })
            .then(() => {
              this.noConfirmClick(res.data[0].id, this.auditMemo)
            }).catch(() => { })
        }
      },
      // 确认API
      async doAudit(id, auditMemo) {
        if (id) {
          const res = await fileAudit({
            id,
            auditMemo
          });
          if (res.code == 1) {
            this.$message.success('提交' + res.message);
          }
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          })
        }

        this.getData();
      },
      // 驳回API
      async noConfirmClick(id, auditMemo) {
        if (id) {
          const res = await fileAuditFail({
            id,
            auditMemo
          });
          if (res.code == 1) {
            this.$message.success('驳回' + res.message);
          }
        } else {
          this.$alert("该任务已完成！", "提示", {
            confirmButtonText: "确定",
            type: "warning"
          })
        }

        this.getData();
      },
      // 申请审批
      async commitApply() {
        const res = await fileApply({ docEntry: this.infoForm.docEntry });
        changeAuditStatus(res, res.data.auditStatus, this.infoForm, "auditStatus");
        changeAuditStatus(res, res.data.auditName, this.infoForm, "auditName");
        changeAuditStatus(res, res.data.auditBy, this.infoForm, "auditBy");
        changeAuditStatus(res, res.data.auditDate, this.infoForm, "auditDate");
        if (res.code == 1) {
          this.$message.success('申请' + res.message);
        }
      },
      // 获取员工信息接口取到相关信息
      async getEmployeeData() {
        const { data: res } = await getEmployeeInfo({ employeeId: this.userInfo.userId })
        this.infoForm.employeeId = res.employeeId;
        this.infoForm.deptId = res.deptId;
        this.infoForm.deptName = res.deptName;
        this.infoForm.post = res.post;
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getEmployeeAssessmentInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
              if (this.infoType === "Copy") {
                this.infoForm.employeeId = this.parentEmployeeId;
                this.infoForm.deptId = this.parentDeptId;
                this.infoForm.deptName = this.parentDeptName;
                this.infoForm.post = this.parentPost;
                this.infoForm.employeeName = this.parentEmployeeName;
                this.infoForm.createBy = this.userInfo.userId;
                this.infoForm.createName = this.userInfo.realName;
                this.infoForm.updateBy = this.userInfo.userId;
                this.infoForm.createTime = "";
                this.infoForm.updateTime = "";
                this.infoForm.oid = "";
                // this.infoForm.ownerId = null;
                this.infoForm.updateName = this.userInfo.realName;
                // 年份不可改，因此必须要初始化当前年份，避免复制时跨年无法修改
                this.infoForm.year1 = dateFormat(new Date(), "yyyy");
                this.infoForm.auditBy = "";
                this.infoForm.auditDate = "";
                this.infoForm.auditName = "";
                this.infoForm.auditStatus = "D";
                this.infoForm.docEntry = "";
              }
            }
          });
        }
      },
      // 保存
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid && this.validateLastDetail() && this.validateThisDetail()) {
                if (this.infoType === "Add" || this.infoType === "Copy") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  this.infoForm["createTime"] = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
                  // 新增保存
                  addEmployeeAssessment(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功!",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.infoType = "Update";
                      this.oid = res.data.oid;
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                  });
                } else if (this.infoType === "Update") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  // this.infoForm.updateTime = this.infoForm.createTime;
                  this.infoForm.updateBy = this.infoForm.createBy;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 修改/保存
                  updateEmployeeAssessment(this.infoForm).then((res) => {
                    if (res.data) {
                      this.$message({
                        type: "success",
                        message: "修改成功!",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                  });
                }
              }
            });
          })
      },
      // last验证
      validateLastDetail() {
        if (this.infoForm.lastItems && this.infoForm.lastItems.length > 0) {
          for (let item of this.infoForm.lastItems) {
            let ruleKeys = Object.keys(this.lastDetailFormRules);
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === "") {
                this.$message.error(this.lastDetailFormRules[fielditem][0].message);
                return false;
              }
            }
          }
        }
        return true;
      },
      // this验证
      validateThisDetail() {
        if (this.infoForm.thisItems && this.infoForm.thisItems.length > 0) {
          for (let item of this.infoForm.thisItems) {
            let ruleKeys = Object.keys(this.thisDetailFormRules);
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === "") {
                this.$message.error(this.thisDetailFormRules[fielditem][0].message);
                return false;
              }
            }
          }
        }
        return true;
      },
      // 新增last明细
      addLastDetail() {
        if (!(this.infoType === "View")) {
          if (!this.infoForm.lastItems) {
            this.infoForm.lastItems = [];
          }
          // if (this.validateDetail()) {
          this.baseDetail.scheduleType = "last";
          let newDetail2 = Object.assign({}, this.baseDetail);
          this.infoForm.lastItems.push(newDetail2);
          // }
        }
      },
      addThisDetail() {
        if (!(this.infoType === "View")) {
          if (!this.infoForm.thisItems) {
            this.infoForm.thisItems = [];
          }
          this.baseDetail.scheduleType = "this";
          // if (this.validateDetail()) {
          let newDetail2 = Object.assign({}, this.baseDetail);
          this.infoForm.thisItems.push(newDetail2);
          // }
        }
      },
      // 清空lsat表格
      clearLastDetail() {
        if (!(this.infoType === "View")) {
          this.infoForm.lastItems = [];
        }
      },
      // 清空this表格
      clearThisDetail() {
        if (!(this.infoType === "View")) {
          this.infoForm.thisItems = [];
        }
      },
      // 删除last明细
      deleteLastDetail() {
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要删除的明细");
            this.$alert("请选择要删除的明细", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
          } else {
            this.$confirm('确认要删除所选数据？' + this.currentRowKey.itemName, '删除', { type: 'warning' }).then(() => {
              this.infoForm.lastItems.splice(
                this.infoForm.lastItems.indexOf(this.currentRowKey),
                1
              );
            })
          }
        }
      },
      // 删除kpa明细
      deleteThisDetail() {
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要删除的明细");
            this.$alert("请选择要删除的明细", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
          } else {
            this.$confirm('确认要删除所选数据？' + this.currentRowKey.itemName, '删除', { type: 'warning' }).then(() => {
              this.infoForm.thisItems.splice(
                this.infoForm.thisItems.indexOf(this.currentRowKey),
                1
              );
            })
          }
        }
      },
      // 复制last
      copyLastDetail() {
        console.log("11111  -copy")
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要复制的明细");
            this.$alert("请选择要复制的明细", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            })
          } else {
            if (this.validateLastDetail()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.lastItems.push(obj);
            }
          }
        }
      },
      // 复制this
      copyThisDetail() {
        console.log("22222  -copy")
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            // this.$message.info("请选择要复制的明细");
            this.$alert("请选择要复制的明细", "提示", {
              confirmButtonText: "确定",
              type: 'warning'
            });
          } else {
            if (this.validateThisDetail()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.thisItems.push(obj);
            }
          }
        }
      },
      currentChange(currentRow, oldCurrentRow) {
        this.currentRowKey = currentRow;
      },
      // 关闭弹窗清除表单清除验证
      handleDialogMannagerClose() {
        this.$refs.mannagerForm.clearValidate();
      },
      // 返回
      backList() {
        this.$emit("handleCancel", false);
      },
      async getSelectData() {
        const results = await Promise.all([
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ])
        this.selectData = {
          auditStatusList: results[0].data
        }
      }
    }
  };
</script>
<style lang="scss" scoped>
  .table-box {
    .header-div {
      width: 100%;
      text-align: center;
      /* 修改月度计划明细标题居中 */
      display: flex;
      position: relative;

      p {
        font-size: 20px;
        color: #409EFF;
        display: inline-block;
        width: 200px;
        position: relative;
        left: 420.5px;
      }

      .text {
        color: #000;
        font-size: 14px;
        margin-top: 30px;
        display: inline-block;
        position: absolute;
        left: 0;
      }

      .btn {
        float: left;
      }
    }
  }

  ::v-deep {
    .el-dialog-div3 {
      .el-dialog {
        width: 1000px !important;
      }
    }

    /* 申请审批按钮 */
    .formBox-title {
      display: flex;
      justify-content: space-between;
    }

    .table-box {
      padding-top: 0px !important;
    }

    .el-step__description.is-finish {
      padding-right: 2% !important;
    }

    /* 责任人样式 */
    .el-dialog-div2 {
      .el-dialog {
        width: 800px !important;

        .el-dialog__header {
          /* height: 0px; */
          border-bottom: none;
        }

        .el-form {
          .el-row {
            .el-col {
              .el-form-item {
                margin-top: 30px;

                .el-form-item__label {
                  width: 70px !important;
                  line-height: 20px !important;
                }

                .el-form-item__content {
                  margin-left: 70px !important;

                  .el-textarea__inner {
                    border: 1px solid #e6dede !important;
                    text-align: left !important;
                    min-height: 120px !important;
                    overflow-y: scroll !important;
                  }
                }
              }
            }
          }
        }
      }
    }

    /* 明细界面表头样式 */
    .detailForm {
      .el-table {
        thead {
          font-size: 15px;

          tr:nth-child(2) {

            th:nth-child(1),
            th:nth-child(2),
            th:nth-child(3) {
              .cell:before {
                content: "*";
                color: #f56c6c;
                margin-right: 4px;
              }
            }
          }
        }
      }

      .el-table:last-child {
        thead {
          tr:nth-child(2) {

            th:nth-child(3),
            th:nth-child(5) {
              /* color: #b4202b; */
            }
          }
        }
      }
    }

    .el-table__body tr.current-row {
      &>td {
        background-color: rgba(225, 225, 225, 0.1) !important;
      }
    }
  }

  .infoPage {
    position: relative;
    top: 0;
    left: 0;
    z-index: 9;
  }

  .mannager-btns {
    float: right;
    margin-left: 10px;
  }

  .step-title-div {
    .step-title-span {
      line-height: 24px;
      vertical-align: bottom;
      display: inline-block;
      margin-right: 16px;
    }

    .stepTitle {
      font-size: 16px;
      color: #333;
      margin-right: 10px;
    }

    .stepNodeTitle {
      font-size: 16px;
      color: #409eff;
      margin-right: 10px;
    }

    .el-button--mini {
      padding: 4px 8px;
    }
  }

  .mannager-box {
    .label-span {
      font-size: 14px;
      display: inline-block;
    }

    .el-link {
      margin-left: 10px;
    }
  }

  .el-divider--horizontal {
    margin-top: 10px;
    margin-bottom: 10px;
  }

  .flowStep-box {
    padding: 10px 40px 40px 40px;

    .el-form {
      padding: 0;
    }
  }

  .empty-tip {
    padding: 0 20px 20px 20px;
  }

  .label-div {
    padding: 6px 0;

    p {
      margin: 0;
    }

    span {
      font-size: 12px;
      color: #666;
      display: inline-block;
      margin-right: 16px;
      min-width: 70px;
    }
  }

  /* .table-box {
    .header-div {
      width: 100%;
      text-align: center;

      .text {
        color: blue;
        padding-left: 300px;
        font-size: 14px;
      }
      .btn {
        float: right;
      }
    }
  } */

  .btn {
    line-height: 22px;
    margin-top: 8px;
    font-weight: normal;
    padding: 0px 8px;
    background: #409EFF;
    color: #fff;
    border: 1px solid #c9c9c9;
    cursor: pointer;
    margin-right: 12px;
    font-size: 12px;

    &:hover {
      background: #d5e1f2;
    }

    &.add {
      background: #409EFF;
      color: white;

      &:hover {
        background: #3c65a4;
      }
    }
  }

  .table-infom {
    margin-top: 20px;
    font-size: 12px;

    table {
      width: 100%;
      border: 1px solid #c9c9c9;

      th {
        line-height: 32px;
        font-weight: bold;
        text-align: center;
        background: #e6e6e6;
        border-bottom: 1px solid #c9c9c9;
      }

      td {
        border-right: 1px solid #c9c9c9;
        border-bottom: 1px solid #c9c9c9;
        line-height: 28px;
      }

      .men-ber {
        width: 130px;
        text-align: center;
        background: #f3f3f3;
      }

      .men-cer {
        width: 130px;
        text-align: left;
        padding-left: 5px;
        background: #f3f3f3;
      }
    }
  }
</style>



<style lang="scss">
  // textarea框聚焦时的颜色
  // .el-table__body tr.current-row > td {
  //   background-color: rgba(225, 225, 225,.1) !important;
  // }
  .el-dialog-div {
    .el-dialog {
      width: 1800px !important;
    }
  }

  /* .detailForm {
    thead {
      tr:nth-child(1) {
        th:nth-child(1) {
          background-color: #e6e6e6;
          .cell {
          }
        }
      }
      tr:nth-child(2) {
        th {
          .cell:before {
            content: "*";
            color: #f56c6c;
            margin-right: 4px;
          }
        }
        th:nth-child(3),th:nth-child(5) {
          color: #b4202b;
        }
      }
    }
  } */
</style>