<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{infoTitle}}-申诉管理</span>
        <div>

          <el-button :disabled="isApplyDisabled" type="primary" size="small" @click="commitApply" v-if="isShowApply">申请审批</el-button>
          <el-button type="primary" size="small" :disabled="isAuditProcss" @click="addAuditProcess">审批情况</el-button>
          <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0;" ref="infoForm" :model="infoForm" :rules="rules"
        :disabled="infoType === 'View'" label-width="120px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="员工姓名" prop="employeeName">
              <el-select v-model="infoForm.employeeName" filterable remote reserve-keyword disabled
                :remote-method="findEmployeeByName" placeholder="请输入关键词" :loading="userByNameLoading"
                @change="changeEmployeeName" ref="employeeRef" clearable>
                <el-option :label="option.employeeName" :value="option.employeeName" v-for="(option, i) in userByNames"
                  :key="i"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门名称" prop="deptName">
              <el-input disabled placeholder="请输入简称" v-model="infoForm.deptName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="岗位" prop="post">
              <el-input disabled placeholder="请输入岗位" v-model="infoForm.post">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申诉日期" prop="applicantSignDate">
              <el-date-picker disabled v-model="infoForm.applicantSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col 
            :class="this.infoForm.auditStatus === 'Y' || this.infoForm.auditStatus === 'Y2' 
            || this.infoForm.auditStatus === 'YS' ? 'font-color-blue' 
            : this.infoForm.auditStatus === 'N' ? 'font-color-red' 
            : ''"
            :span="6">
            <el-form-item prop="auditStatus" label="审批状态">
              <el-select v-model="infoForm.auditStatus" disabled>
                <el-option :label="option.codeValue" :value="option.codeId"
                  v-for="(option, index) in selectData.auditStatusList" :key="index">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="创建人" prop="createName">
              <el-input disabled v-model="infoForm.createName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="申诉人签字" prop="employeeSign">
              <el-input disabled placeholder="请输入申诉人签字" v-model="infoForm.employeeSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="创建日期" prop="createTime">
              <el-date-picker v-model="infoForm.createTime" type="date" disabled placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="6">
            <el-form-item label="申诉人签字日期" prop="employeeSignDate">
              <el-date-picker disabled v-model="infoForm.employeeSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col> -->
        </el-row>

        <!-- <el-row :gutter="20">
          
          <el-col :span="6">
            <el-form-item label="调查人签字" prop="auditorSign">
              <el-input placeholder="请输入调查人签字" v-model="infoForm.auditorSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="调查人签字日期" prop="auditorSignDate">
              <el-date-picker v-model="infoForm.auditorSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row> -->

        <!-- <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="申诉人意见" prop="description">
              <el-input placeholder="请输入申诉人意见" v-model="infoForm.description">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="复核人签字" prop="checkerSign">
              <el-input placeholder="请输入复核人签字" v-model="infoForm.checkerSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="复核人签字日期" prop="checkerSignDate">
              <el-date-picker v-model="infoForm.checkerSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row> -->

        <!-- <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="申请人签字" prop="applicantSign">
              <el-input placeholder="请输入申请人签字" v-model="infoForm.applicantSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="考核人签字" prop="managerSign">
              <el-input placeholder="请输入考核人签字" v-model="infoForm.managerSign">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="考核人签字日期" prop="managerSignDate">
              <el-date-picker v-model="infoForm.managerSignDate" type="date" placeholder="选择日期时间"
                value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row> -->
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="申诉内容" prop="content">
              <el-input type="textarea" placeholder="请输入申诉内容" v-model="infoForm.content"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="申诉调查结果" prop="result">
              <el-input type="textarea" placeholder="请输入申诉调查结果" v-model="infoForm.result">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <!-- 审批情况 -->
    <div class="el-dialog-div3">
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
          :getList="fetchDataAuditMemo" 
        />
      </el-dialog>
    </div>
  </div>
</template>
<script>
  import {
    addAssessmentAppeal,
    updateAssessmentAppeal,
    getAssessmentAppealInfo,
  } from "@/api/hr/hrAssessmentAppealController";
  import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";
  import {
    getDeptNameList
  } from "@/api/hr/hrDepartmentController";
  import {
    assessmentAppealInfoByRef,
    fileApply,
  } from "@/api/hr/hrAssessmentAppealController";
  import localDataSource from "./localDataSource";
  import { cellStyle } from "@/utils/cellStyle";
  import { getTime } from "@/utils/getCurrentTime";
  import { mapGetters } from 'vuex';
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import { getfileTaskList } from "@/api/hr/hrFileProcessController";
  import changeAuditStatus from '@/views/employeeSchedule/changeAuditStatus';
  import Vue from "vue"

  const noEmpty = { required: true, message: "此项不能为空", trigger: "blur" };
  export default {
    name: "AssessmentAuditInfo",
    props: {
      oid: {
        type: String,
        default: "",
      },
      parentDeptName: {
        type: String,
        default: "",
      },
      parentDeptId: {
        type: String,
        default: "",
      },
      parentPostName: {
        type: String,
        default: "",
      },
      parentDocEntry: {
        type: String,
        default: "",
      },
      parentTargetEntry: {
        type: String,
        default: "",
      },
      parentEmployeeName: {
        type: String,
        default: "",
      },
      parentEmployeeId: {
        type: String,
        default: "",
      },
      parentAppealStatus: {
        type: String,
        default: "",
      },
    },
    data() {
      return {
        auditProcessDialog: false,
        userByNameLoading: false,
        isHasData: false,
        // 选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            deptNameList: { type: Array, defalut: () => [] }, //部门名称
            auditStatusList: { type: Array, default: () => [] }, //审批状态
          }),
        },
        localDataSource: localDataSource,
        noEmpty,
        // 是否显示更新人
        updateByVisible: false,
        form: {
          docEntry: "",
          docType: "",
        },
        infoForm: {
          applicantSign: "",
          applicantSignDate: "",
          auditBy: "",
          auditDate: "",
          auditName: "",
          auditStatus: "",
          auditorSign: "",
          auditorSignDate: "",
          baseEntry: "",
          baseType: "",
          checkerSign: "",
          checkerSignDate: "",
          content: "",
          createBy: "",
          createName: "",
          createTime: "",
          deptId: "",
          deptName: "",
          description: "",
          docEntry: "",
          docNo: "",
          docTitle: "",
          employeeId: "",
          employeeName: "",
          employeeSign: "",
          employeeSignDate: "",
          fromDate: "",
          isAgree: "",
          managerSign: "",
          managerSignDate: "",
          oid: "",
          post: "",
          remark: "",
          result: "",
          toDate: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          userId: ""
        },
        userByNames: [],
        infoType: this.optype,
        rules: {
          // deptCode: [
          //   { required: true, message: "部门编码不能为空", trigger: "blur" },
          // ],
          // abbrName: [
          //   { required: true, message: "简称不能为空", trigger: "blur" },
          // ],
          // deptName: [
          //   { required: true, message: "部门全称不能为空", trigger: "blur" },
          // ],
          // deptStatus: [
          //   { required: true, message: "部门状态不能为空", trigger: "blur" },
          // ],
          // updateBy: [
          //   { required: true, message: "更新人不能为空", trigger: "blur" },
          // ],
        },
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
            prop: "auditDate",
            label: "审批时间",
            minWidth: "120",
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
                        : row.auditStatus == "Y2"
                          ? "确认(无需审批)"
                          : row.auditStatus == "N"
                            ? "驳回"
                            : "未申请审批";
            },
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
        stepList: [],
        count: 0,
        isAction: true
      };
    },
    computed: {
      // activeIndex() {
      //   return this.stepList.length;
      // },
      infoTitle() {
        return this.isHasData ? "修改" : "新增";
      },
      // 审批情况
      isAuditProcss() {
        return this.infoForm.auditStatus === "D";
      },
      // addAuditProcess() {
      //   this.auditProcessDialog = true;
      // },
      // 驳回或确认按钮必须是申请状态为已申请状态才能点击
      isConfirmDisabled() {
        return this.infoForm.auditStatus !== "S" && this.infoForm.auditStatus !== "UP";
      },
      // 控制申请审批按钮显示隐藏
      isShowApply() {
        if(this.isHasData) {
          return true;
        } else {
          return false;
        }
      },
      isApplyDisabled() {
        if (this.infoForm.auditStatus !== "D" && this.infoForm.auditStatus !== "D1" && this.infoForm.auditStatus !== "N") {
          return true;
        } else if (this.parentAppealStatus === "Y") {
          return true;
        } else {
          return false;
        }
      },
      isShowBtn() {
        if (this.parentEmployeeId === this.userInfo.userId) {
          return false;
        } else {
          return true;
        }
      },
      ...mapGetters(['userInfo'])
    },
    created() {
      this.getData();
      this.infoForm.auditStatus = "D";
      this.infoForm.createTime = getTime();
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.userId = this.parentEmployeeId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.baseType = "employeeAssessment";
      this.infoForm.baseEntry = this.parentDocEntry;
      this.infoForm.deptName = this.parentDeptName;
      this.infoForm.deptId = this.parentDeptId;
      this.infoForm.post = this.parentPostName;
      this.infoForm.employeeName = this.parentEmployeeName;
      this.infoForm.employeeId = this.parentEmployeeId;
      this.infoForm.applicantSignDate = getTime();
      this.infoForm.employeeSignDate = getTime();
      this.infoForm.employeeSign = this.parentEmployeeName;
      console.log('targetDocEntry', this.parentTargetEntry);
    },
    mounted() {
      this.getSelectData();
    },
    methods: {
      cellStyles: cellStyle,
      // 获取审批情况列表数据
      fetchDataAuditMemo: getfileTaskList,
      // 审批情况弹窗
      addAuditProcess() {
        this.form.docEntry = this.parentTargetEntry;
        this.form.docType = "assessmentAppeal";
        this.auditProcessDialog = true;
      },
      // 提交审批
      async commitApply() {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        const res = await fileApply({
          docEntry: this.infoForm.docEntry,
          // docEntry: this.parentDocEntry,
        });
        changeAuditStatus(res, res.data.auditStatus, this.infoForm, "auditStatus");
        changeAuditStatus(res, res.data.auditName, this.infoForm, "auditName");
        changeAuditStatus(res, res.data.auditBy, this.infoForm, "auditBy");
        changeAuditStatus(res, res.data.auditDate, this.infoForm, "auditDate");
        if (res.code === 1) {
          this.$message.success("申请" + res.message);
        }
        this.getData();
        this.isAction = true;
      },
      // 修改、查阅时获取数据
      async getData() {
        const res = await assessmentAppealInfoByRef({
          baseEntry: this.parentDocEntry
        })
        console.log('docEntry', res);
        if (!!res.data) {
          for (let key in this.infoForm) {
            this.infoForm[key] = res.data[key];
          }
          this.isHasData = true;
        }
      },
      // 保存
      handleSave() {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.isHasData) {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = getTime();
                  this.infoForm["updateBy"] = this.parentEmployeeId;
                  this.infoForm["updateName"] = this.parentEmployeeName;
                  updateAssessmentAppeal(this.infoForm).then((res) => {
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
                    this.isAction = true;
                  })
                } else {
                  addAssessmentAppeal(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功!",
                      });
                      for (let key in this.infoForm) {
                        this.infoForm[key] = res.data[key];
                      }
                      this.isHasData = true;
                      this.oid = res.data.oid;
                    } else {
                      this.$message({
                        type: "error",
                        message: "保存失败!",
                      });
                    }
                    this.isAction = true;
                  });
                }
              }
            })
          })
          this.isAction = true;
      },
      // 远程搜索
      async findEmployeeByName(employeeName) {
        if (!employeeName) {
          this.userByNames = [];
          return;
        }
        this.userByNameLoading = true;
        const res = await getEmployeeListByName({ employeeName: employeeName });
        if (res.data && res.data.length) this.userByNames = res.data;
        this.userByNameLoading = false;
      },
      changeEmployeeName(val) {
        const result1 = this.userByNames.find(item => item.employeeName === val)
        if (val !== null) {
          this.infoForm.deptName = result1.deptName;
          this.infoForm.employeeName = result1.employeeName;
          this.infoForm.employeeId = result1.employeeId;
          this.infoForm.deptId = result1.deptId;
          this.infoForm.post = result1.post;
        } else {
          this.infoForm.deptName = "";
          this.infoForm.post = "";
        }
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          getDeptNameList({}),
          selectApi.getStandardCode({
            codeName: "auditStatus",
          }),
        ]);

        this.selectData = {
          deptNameList: results[0].data,
          auditStatusList: results[1].data,
        };
      },
      // 关闭弹窗清除表单清除验证
      handleDialogMannagerClose() {
        this.$refs.mannagerForm.clearValidate();
      },
      // 返回
      backList() {
        this.$emit("handleCancel2", false);
      },
    },
  };
</script>
<style lang="scss" scoped>
  .formBox-title {
    display: flex;
    justify-content: space-between;
  }

  ::v-deep {
    .el-dialog-div3 {
      .el-dialog {
        width: 1000px !important;
      }
    }

    .el-textarea__inner {
      height: 80px;
      text-align: left;
      border: 1px solid #e6dede;
      overflow-y: scroll;
      font-size: 14px;
      margin-top: 8px;
    }

    .el-form-item__label {
      width: 123px !important;
    }

    .el-form-item__content {
      margin-left: 123px !important;
    }

    .el-step__description.is-finish {
      padding-right: 2% !important;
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
      margin: 0px;
    }

    span {
      font-size: 12px;
      color: #666;
      display: inline-block;
      margin-right: 16px;
      min-width: 70px;
    }
  }

  // .el-input-width {
  //   width: 280px;
  // }
</style>