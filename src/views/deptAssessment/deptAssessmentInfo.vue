<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-职能部门考评汇总表</span>
        <div>
          <el-button type="warning" :disabled="alreadApplyAudit" v-if="infoType !== 'Audit' && infoType !== 'Add'" size="small" @click="refreshBtn">重新读取</el-button>
          <el-button type="primary" v-if="infoType !== 'Audit' && infoType !== 'Add'" size="small" @click="commitApply">
            申请审批</el-button>
          <el-button type="primary" size="small" @click="addAuditProcess">审批情况</el-button>
          <el-button type="primary" v-if="infoType === 'Audit'" size="small" @click="doApply">确认</el-button>
          <el-button type="primary" v-if="infoType === 'Audit'" size="small" @click="doBack">驳回</el-button>
          <el-button type="primary" v-if="infoType === 'Update' || infoType === 'Add'" @click="handleSave" size="small">
            保存</el-button>
          <el-button @click="handleExport" type="primary" size="small">导出</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        size="small" label-width="120px">
        <el-row :gutter="0">
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input v-model="infoForm.year1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="month1" label="月度">
              <el-input v-model="infoForm.month1"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="创建人" prop="employeeName">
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
            <el-form-item prop="auditName" label="审批人">
              <el-input v-model="infoForm.auditName" disabled></el-input>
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
      </el-form>
    </div>
    <div class="table-box detailForm" style="margin-top: 0px">
      <el-table :data="infoForm.items" highlight-current-row :show-header="true" size="mini" style="width: 100%"
        ref="detailForm" @current-change="currentChange">
        <el-table-column label="明细" align="center">
          <el-table-column v-for="col in this.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
      </el-table>
    </div>
    <!-- 审批情况 -->
    <div class="el-dialog-div3">
      <el-dialog :visible.sync="auditProcessDialog" width="200px">
        <!-- <el-button @click="backAuditProcess" type="defalut" size="small">返回</el-button> -->
        <table-card :cell-style="cellStyles" class="x-table-card--normal" border stripe size="small" :extraParam="form" btnGroup="refresh"
          row-class-name="text-center" header-cell-class-name="text-center" actionColumnWidth="80"
          :columns="auditMemoColumns" :getList="fetchDataAuditMemo" />
      </el-dialog>
    </div>
  </div>
</template>
<script>

  import * as api from "@/api/hr/employeeAssessmentVoucher.js";
  // 获取员工信息取回post和deptName
  import { getEmployeeList as getEmployeeListByName, getEmployeeInfo } from "@/api/hr/hrEmployeeController";
  import { getUserTaskInfo, getfileTaskList } from "@/api/hr/hrFileProcessController";
  import { addEmployeeAssessmentVoucher, refresh , exportToExcel } from "@/api/hr/employeeAssessmentVoucher";

  import * as selectApi from '@/api/hr/hrStandardCodeController'
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";
  import { cellStyle } from "@/utils/cellStyle";
  import Vue from "vue";

  export default {
    name: "deptAssessmentInfo",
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
        auditProcessDialog: false,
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
        currentRowKey: null,
        form: {
          docEntry: "",
          docType: "",
        },
        // 主表
        infoForm: {
          docEntry: "", //单据号
          docNo: "", //单据号
          docTitle: "职能部门考评汇总表", //备注
          deptId: "", //部门
          deptName: "", //部门名称
          employeeId: null, //员工
          employeeCode: "",
          employeeName: "", //员工姓名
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
          userId: "",
          oid: "", //
          items: [], //
        },
        columns: [
          {
            label: "行号",
            type: "index",
            minWidth: "80",
            align: "center"
          },
          {
            prop: "deptName",
            label: "部门名称",
            minWidth: "180",
            width: '180px',
            align: "center"
          },
          {
            prop: "employeeName",
            label: "员工姓名",
            Width: "180px",
            align: "center"
          },
          {
            prop: "score",
            label: "得分",
            Width: "100px",
            align: "center"
          },
          {
            prop: "assessmentGrade",
            label: "考核等级",
            Width: "80px",
            align: "center"
          },
          {
            prop: "remark",
            label: "优秀理由",
            minWidth: "220px",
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
        filterForm: {
          post: '',
          itemType: ''
        },
        infoType: this.optype,
        rules: {
        },
        detailFormRules: {
          // content: [
          //   {
          //     validator: this.validateCommon,
          //     required: true,
          //     message: "请输入完成",
          //     trigger: "blur",
          //   },
          //   { max: 30, message: "考核内容最大输入长度为30字符", trigger: "blur" },
          // ],
        },
        stepList: [],
        // 考核项目路由字段
        employee_info: {},
        auditStatusRes: "",
        isAction: true,
        count: 0
      };
    },
    // watch: {
    //   infoForm: {
    //     handler(newVal, oldVal) {
    //       if(this.infoType === "Update") {
    //         this.count++;
    //       }
    //     },
    //     immediate: false,
    //     deep: true
    //   }
    // },
    created() {
      this.getEmployeeData();
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      this.infoForm.month1 = dateFormat(new Date(), "MM");
      this.infoForm.auditStatus = "D";
      this.infoForm.employeeName = this.userInfo.realName;
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅", Audit: "审批", Copy: "复制" }[this.infoType] || "";
      },
      // 已经申请审批/审批确认/无需审批
      alreadApplyAudit() {
        return this.infoForm.auditStatus === "Y" || this.infoForm.auditStatus === "Y2" || this.infoForm.auditStatus === "S";
      }
    },
    mounted() {
      this.getData();
      this.getSelectData();
    },
    // /fileProcess/userTaskInfo
    methods: {
      // 明细窗体刷新功能
      async refreshBtn() {
        const {data:res} = await refresh(
          // this.oid
          this.infoForm.docEntry
        )
        console.log(res);
        this.getData();
      },
      cellStyles: cellStyle,
      addAuditProcess() {
        this.form.docType = "employeeAssessmentVoucher";
        this.form.docEntry = this.infoForm.docEntry;
        this.auditProcessDialog = true;
      },
      // 获取审批情况列表数据
      fetchDataAuditMemo: getfileTaskList,
      handleExport() {
        exportToExcel({docEntry: this.infoForm.docEntry})
      },
      //确认
      async doApply() {
        const res = await getUserTaskInfo({
          docType: 'employeeAssessmentVoucher',
          docEntry: this.infoForm.docEntry,
          userId: this.userInfo.userId
        });
        if (res.data && res.data.length) {
          this.$confirm('是否确认职能部门考评汇总表的申请？',
            '确认', { type: 'warning' })
            .then(() => {
              this.doAudit(res.data[0].id)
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
          this.$confirm('是否驳回职能部门考评汇总表的申请？',
            '驳回', { type: 'warning' })
            .then(() => {
              this.noConfirmClick(res.data[0].id)
            }).catch(() => { })
        }
      },
      // 确认API
      async doAudit(id) {
        const res = await api.fileAudit({ id: id });
        if (res.code == 1) {
          this.$message.success('提交' + res.message);
        }
        this.getData();
      },
      // 驳回API
      async noConfirmClick(id) {
        const res = await api.fileAuditFail({ id: id });
        if (res.code == 1) {
          this.$message.success('驳回' + res.message);
        }
        this.getData();
      },
      // 申请审批
      async commitApply() {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        const res = await api.fileApply({ docEntry: this.infoForm.docEntry });
        if (res.code == 1) {
          this.$message.success('申请' + res.message);
        }
        this.getData();
        this.isAction = true;
      },
      // 获取员工信息接口取到相关信息
      async getEmployeeData() {
        const { data: res } = await getEmployeeInfo({ employeeId: this.userInfo.userId })
        // this.employee_info = res;
        this.infoForm.employeeId = res.employeeId;
        this.infoForm.deptId = res.deptId;
        this.infoForm.deptName = res.deptName;
        this.infoForm.post = res.post;
      },
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          api.getEmployeeAssessmentVoucherInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              this.auditStatusRes = res.data.auditStatus;
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
              }
            }
          });
        }
      },
      // 保存
      handleSave() {
        if(this.isAction === false) {
          return;
        }
        this.isAction = false;
        this.$confirm('确认保存职能部门考评汇总表?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  // 新增保存
                  api.addEmployeeAssessmentVoucher(this.infoForm).then((res) => {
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
                    this.isAction = true;
                  });
                }
                // else if (this.infoType === "Update") {
                //   // 初始化 更新时间
                //   this.infoForm["updateTime"] = dateFormat(
                //     new Date(),
                //     "yyyy-MM-dd HH:mm:ss"
                //   );
                //   this.infoForm.updateTime = this.infoForm.createTime;
                //   this.infoForm.updateBy = this.infoForm.createBy;
                //   this.infoForm.updateName = this.infoForm.updateName;
                //   // 修改/保存
                //   api.updateEmployeeAssessmentVoucher(this.infoForm).then((res) => {
                //     if (res.data) {
                //       this.$message({
                //         type: "success",
                //         message: "修改成功!",
                //       });
                //       for (let key in this.infoForm) {
                //         this.infoForm[key] = res.data[key];
                //       }
                //     } else {
                //       this.$message({
                //         type: "error",
                //         message: "保存失败!",
                //       });
                //     }
                //   });
                // }
              }
            });
          });
          this.isAction = true;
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
  }

  .infoPage {
    position: relative;
    top: 0;
    left: 0;
    z-index: 9;
    margin: 10px;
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

  ::v-deep {

    /* 明细界面表头样式 */
    .detailForm {
      .el-table {
        thead {
          font-size: 15px;
        }
      }
    }

    .el-table {
      tbody {
        tr {
          td:nth-last-child(1) {
            .cell {
                text-align: left;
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
</style>
