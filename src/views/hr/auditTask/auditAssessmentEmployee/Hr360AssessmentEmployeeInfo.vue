<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-内部客户</span>
        <div>
          <!-- <el-button
            type="primary"
            size="small"
            :disabled="isAuditProcss"
            @click="addAuditProcess">
            审批情况
          </el-button> -->
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="100px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input v-model="infoForm.year1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="18">
            <el-form-item prop="remark" label="备注">
              <el-input v-model="infoForm.remark"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
            </el-form-item>
          </el-col>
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
    <div class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-table 
        :data="infoForm.items" 
        highlight-current-row 
        :show-header="true" 
        ref="detailForm" 
        border
        @current-change="currentChange" 
        size="mini" 
        style="width: 100%;">
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
      </el-table>
    </div>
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
  import RoleUser from "./components/roleUser/RoleUser";
  import { cellStyle } from "@/utils/cellStyle";
  import {
    getHr360AssessmentEmployeeInfo,
    addHr360AssessmentEmployee,
    updateHr360AssessmentEmployee,
    publishHr360AssessmentEmployee,
    getEmployeeList,
    assessmentEmployeeFilter
  } from "@/api/hr/hr360AssessmentEmployeeController";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import detailData from "./hr360AssessmentEmployeeDetail.js";
  import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";
  import { mapGetters } from "vuex";
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";
  import { dateFormat } from "@/utils";
  import { getDeptNameList } from '@/api/hr/hrDepartmentController';
  // import { getEmployeeList } from "@/api/hr/hrEmployeeController";

  export default {
    name: "Hr360AssessmentEmployeeInfo",
    components: {
      RoleUser
    },
    props: {
      oid: {
        type: String,
        default: "",
      },
      optype: {
        type: String,
        default: "",
      },
    },
    data() {
      return {
        // auditProcessDialog: false,
        // form: {
        //   docEntry: "",
        //   docType: ""
        // },
        // auditMemoColumns: [
        //   {
        //     prop: "auditName",
        //     label: "申请/审批人",
        //     minWidth: "100",
        //     align: "center",
        //   },
        //   {
        //     prop: "taskName",
        //     label: "申请/审批流程",
        //     minWidth: "100",
        //     align: "center",
        //   },
        //   {
        //     prop: "auditStatus",
        //     label: "状态",
        //     minWidth: "110",
        //     align: "center",
        //     formatter(row) {
        //       return row.auditStatus == "D"
        //         ? "未申请审批"
        //         : row.auditStatus == "S"
        //           ? "已申请"
        //           : row.auditStatus == "D1"
        //             ? "审批后修改"
        //             : row.auditStatus == "UP"
        //               ? "上报"
        //               : row.auditStatus == "YS"
        //                 ? "确认(系统)"
        //               : row.auditStatus == "Y"
        //                 ? "确认"
        //                 : row.auditStatus == "N"
        //                   ? "驳回"
        //                   : "未申请审批";
        //     },
        //   },
        //   {
        //     prop: "auditDate",
        //     label: "审批时间",
        //     minWidth: "120",
        //     align: "center",
        //   },
        //   {
        //     prop: "actorId",
        //     label: "节点",
        //     minWidth: "60",
        //     align: "center",
        //   },
        //   {
        //     prop: "auditMemo",
        //     label: "审批意见",
        //     minWidth: "350",
        //     align: "left",
        //   },
        // ],
        detailData: detailData(this),
        userByNameLoading: false,
        formUserByNameLoading: false,
        parentEmployeeId: "",
        parentForm: {},
        userByNames: [],
        employeeDialog: false,
        currentRole: {},
        formUserByNames: [],
        employeeNameVal: "",
        //选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            deptNameList: { type: Array, default: () => [] }, //部门
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          }),
        },
        baseDetail: {
          docEntry : '',
          docNo: '',
          docTitle: '' ,
          year1: null,
          employeeId: '',
          employeeCode: '',
          employeeName: '' ,
          deptId: '',
          deptName: '' ,
          post: '',
          voucherId: null ,
          assessmentTemplateId: '',
          auditors: '',
          remark: '',
          createName: '',
          createBy: '',
          createTime: '',
          updateName: null,
          updateBy: null,
          updateTime: null
        },
        // form: {
        //   deptId: "",
        //   employeeName: "",
        // },
        infoForm: {
          auditBy: "",//审批人
          auditName: "",//审批人
          auditDate: "",//审批时间
          auditStatus: "",//审批状态
          deptName: "",
          deptId: "",
          post: "",
          assessmentTemplateId: "",
          auditors: "",
          createBy: "",
          createName: "",
          createTime: "",
          docEntry: "",
          docNo: "",
          docTitle: "",
          employeeCode: "",
          employeeId: "",
          employeeName: "",
          oid: "",
          remark: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          year1: null,
          items: [],
        },
        infoType: this.optype,
        rules: {
          // salaryType: [
          //   { required: true, message: "薪酬类型不能为空", trigger: "change" },
          // ],
        },
        detailFormRules: {
          // post: [
          //   {
          //     validator: this.validateCommon,
          //     required: true,
          //     message: "请输入岗位",
          //     trigger: "blur",
          //   },
          //   { max: 50, message: "岗位最大输入长度为50字符", trigger: "blur" },
          // ]
        },
        stepList: [],
      };
    },
    created() {
      this.infoForm.auditStatus = "D";
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      // this.form.docEntry = this.oid;
      // this.form.docType = "assessmentEmployee";
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅",Audit: "审批" }[this.infoType] || "";
      },
      // 审批情况
      // isAuditProcss() {
      //   return this.infoForm.auditStatus === "D";
      // },
    },
    mounted() {
      this.getData();
      this.getSelectData();
    },
    methods: {
      // cellStyles: cellStyle,
      // fetchData: getfileTaskList,
      // addAuditProcess() {
      //   this.auditProcessDialog = true;
      // },
      resetForm() {
        this.$refs.form.resetFields();
      },
      // 添加明细员工姓名
      // fetchDataEmployeeNameList: getEmployeeList,
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getHr360AssessmentEmployeeInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
            }
          });
        }
      },
      // 下拉框接口调用
      async getSelectData() {
        const results = await Promise.all([
          getDeptNameList({}),
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ]);
        this.selectData = {
          deptNameList: results[0].data,
          auditStatusList: results[1].data
        };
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
    },
  };
</script>

<style lang="scss" scoped>
  .formBox-title {
    justify-content: space-between;
    display: flex;
  }

  ::v-deep {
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
    .el-card__body {
      padding: 0px;
    }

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

    /* tab选项卡 */
    .el-tabs--card>.el-tabs__header .el-tabs__item {
      border-bottom: none;
      border-left: none;
    }

    .el-tabs__item.is-active {
      color: #fff;
      font-weight: 700;
      font-size: 18px;
      background-color: #409eff;
    }

    .el-tabs__item {
      color: #000;
      font-weight: 700;
      font-size: 16px;
      background-color: #fff;
    }

    .table-box {
      padding-top: 0px !important;
    }

    .el-step__description.is-finish {
      padding-right: 2% !important;
    }

    /* 设置单元格的样式 */
    .el-table {
      thead {
        tr {
          th:nth-child(6).is-leaf {
            border-bottom: none !important;
          }
        }
      }
      tbody {
        tr:nth-child(1) {
          td:nth-child(6) {
            border-top: 1px solid #8080804d  !important;
          }
        }
        tr {
          td:nth-child(2),
          td:nth-child(3),
          td:nth-child(4) {
            .cell {
              .el-input.el-input--medium {
                .el-input__inner {
                  text-align: center !important;
                }
              }
            }
          }
          td:nth-child(5) {
            .cell {
              text-align: left !important;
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

  /* ::v-deep{}结束 */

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

  .table-box {
    .header-div {
      width: 100%;
      text-align: center;

      .text {
        color: black;
        /* padding-left: 300px; */
        font-size: 14px;
      }

      .btn {
        float: left;
      }
    }
  }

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
      background: #409eff;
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
