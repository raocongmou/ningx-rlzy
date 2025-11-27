<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-年终奖</span>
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
        <el-row>
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input disabled v-model="infoForm.year1" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="createName" label="创建人">
              <el-input disabled v-model="infoForm.createName" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="createTime" label="创建时间">
              <el-date-picker v-model="infoForm.createTime" disabled type="date" value-format="yyyy-MM-dd" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item prop="remark" label="备注">
              <el-input v-model="infoForm.remark" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="auditDate" label="审批时间">
              <el-date-picker value-format="yyyy-MM-dd" placeholder="请选择日期时间" v-model="infoForm.auditTime" type="date"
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
      </el-row>
      </el-form>
    </div>
    <div class="table-box detailForm" style="padding: 20px; background: #fff">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="总经理室" name="first">
          <el-table :data="infoForm.items1" highlight-current-row :show-header="true" ref="detailForm" border
            @current-change="currentChange" size="mini" style="width: 100%;">
            <el-table-column label="总经理室明细">
              <el-table-column v-for="col in managerData.columns" :prop="col.prop" :type="col.type" :label="col.label"
                :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
                :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="主管以上" name="second">
          <el-table :data="infoForm.items2" highlight-current-row :show-header="true" ref="detailForm" border
            @current-change="currentChange" size="mini" style="width: 100%;">
            <el-table-column label="主管以上明细">
              <el-table-column v-for="col in majorData.columns" :prop="col.prop" :type="col.type" :label="col.label"
                :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
                :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="员工" name="third">
          <el-table :data="infoForm.items3" highlight-current-row :show-header="true" ref="detailForm" border
            @current-change="currentChange" size="mini" style="width: 100%;">
            <el-table-column label="员工明细">
              <el-table-column v-for="col in employeeData.columns" :prop="col.prop" :type="col.type" :label="col.label"
                :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
                :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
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
  import {
    getAnnualAssessmentDistributionInfo,
    // initEmployeeList,
  } from "@/api/hr/hrAnnualAssessmentDistributionController";
  import * as selectApi from "@/api/hr/hrStandardCodeController";
  import managerData from "./manager.js";
  import employeeData from "./employee.js";
  import majorData from "./major.js";
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";
  // import getInitData from '@/views/annualAssessmentDistribution/hooks';
  // import { cellStyle } from "@/utils/cellStyle";
  // import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";

  export default {
    name: "AnnualAssessmentDistributionInfo",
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
        // 审批意见弹窗
        auditProcessDialog: false,
        // table数据查询的额外参数
        // form: {
        //   docEntry: "",
        //   docType: ""
        // },
        // 总经理室
        managerData: managerData(this),
        //主管
        majorData: majorData(this),
        //员工
        employeeData: employeeData(this),
        userByNameLoading: false,
        userByNames: [],
        //选项框select
        selectData: {
          type: Object,
          defalut: () => ({
            auditStatusList: { type: Array, default: () => ([]) }, //审批状态
          }),
        },
        baseDetail: {
          bonus: null,//年终可发放奖金(年终奖金 + 奖金金额)
          bonusPay: null,//年度应发奖金(年终绩效奖金比例)
          bonusRemain: null,//年度剩余可发放(年度应发奖金-(1-12)月应发奖金)
          bounsPaid: null,//1-12月已发奖金(取工资系统帐套数据(应发数))
          deptId: "",
          deptName: "",
          docEntry: "",
          employeeCode: "",
          employeeId: "",
          employeeName: "",
          factor: null,//当前系数
          factorAdvance: null,//调薪前系数
          id: "",
          increaseAmount: null,//同比增加金额
          lastIncome: null,//去年年收入
          monthBonusBase: null,//月度奖金基数
          post: "",
          remark: "",
          rewardMoney: null,//奖励金额
          salaryAdjustDate: "",//调薪日期
          salaryPaid: null,//1-12月已付工资
          salaryUnpaid: null,//年终年薪发放额
          scalePercent: null,//年终绩效奖金比例
          score: null,//年度绩效分
          serialNo: null,
          thisIncome: null,//当年年收入
          type1: "",//9-总经理室。1-部门经理。2-副经理。3-主管员工
          year1: null,//年度
          yearBounsBase: null,//年奖金基数
          yearEndBonus: null,//年终奖金
          yearlyBonus: null,//1-12月应发奖金(系数*奖金基数，如果有调薪，则分段计算)
          yearlySalary: null//年薪
        },
        infoForm: {
          auditBy: "",
          auditName: "",
          auditStatus: "",
          auditDate: "",
          createBy: "",
          createName: "",
          createTime: "",
          deptId: "",
          deptName: "",
          docEntry: "",
          docNo: "",
          docTitle: "",
          oid: "",
          remark: "",
          updateBy: "",
          updateName: "",
          updateTime: "",
          year1: null,
          items1: [],
          items2: [],
          items3: [],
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
        stepList: [],
        activeName: "first"
      };
    },
    created() {
      // this.initEmployeeList();
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      this.infoForm.auditStatus = "D";
      // this.form.docEntry = this.oid;
      // this.form.docType = "AnnualAssessmentDistribution";
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅" }[this.infoType] || "";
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
      // 不同状态自体颜色样式
      // cellStyles: cellStyle,
      // 拿到表格数据
      // fetchData: getfileTaskList,
      // 审批过程弹窗
      // addAuditProcess() {
      //   this.auditProcessDialog = true;
      // },
      // // 初始化新增数据
      // async initEmployeeList() {
      //   const {data:res} = await initEmployeeList();
      //   if(res) {
      //     if(res.items1) {
      //       res.items1.forEach((item, index) => {
      //         getInitData(this, item, "items1");
      //       })
      //     }
      //     if(res.items2) {
      //       res.items2.forEach((item, index) => {
      //         getInitData(this, item, "items2");
      //       })
      //     }
      //     if(res.items3) {
      //       res.items3.forEach((item, index) => {
      //         getInitData(this, item, "items3");
      //       })
      //     }
      //   }
      // },
      // 处理tabs切换
      handleClick({ name }, event) {
        this.activeName = name;
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getAnnualAssessmentDistributionInfo({ docEntry: this.oid }).then((res) => {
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
          selectApi.getStandardCode({
            codeName: 'auditStatus'
          })
        ]);
        this.selectData = {
          auditStatusList: results[0].data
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
    /* 审批窗口样式 */
    .el-dialog-div2 {
      .el-dialog {
        width: 800px !important;

        .el-dialog__header {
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
    .el-dialog-div3 {
      .el-dialog {
        width: 800px !important;
      }
    }

    /* 申请审批按钮 */
    .formBox-title {
      display: flex;
      justify-content: space-between;
    }

    /* tab选项卡 */
    /* .el-tabs--card>.el-tabs__header .el-tabs__item {
      border-bottom: none;
      border-left: none;
    } */

    /* .el-tabs__item.is-active {
      color: #fff;
      font-weight: 700;
      font-size: 18px;
      background-color: #409eff;
    } */

    /* .el-tabs__item {
      color: #000;
      font-weight: 700;
      font-size: 16px;
      background-color: #fff;
    } */

    .table-box {
      padding-top: 0px !important;
    }

    .el-step__description.is-finish {
      padding-right: 2% !important;
    }

    /* 设置单元格的样式 */
    .el-table {
      tbody {
        tr {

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