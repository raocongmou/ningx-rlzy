<template>
  <div>
    <div class="formBox topForm infoPage">
      <div class="formBox-title">
        <span>{{ infoTitle }}-月度考核纬度设置</span>
        <div>
          <el-button v-if="infoType !== 'View'" @click="handleSave" type="primary" size="small">保存</el-button>
          <el-button @click="backList" type="defalut" size="small">返回</el-button>
        </div>
      </div>
      <el-form style="padding-bottom: 0" ref="infoForm" :model="infoForm" :rules="rules" :disabled="infoType === 'View'"
        label-width="120px" size="small">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item prop="year1" label="年度">
              <el-input v-model="infoForm.year1" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="month1" label="月度">
              <el-input v-model="infoForm.month1" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="备注" prop="docTitle">
              <el-input disabled v-model="infoForm.docTitle"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="是否年度" prop="isAnnual">
              <el-radio-group v-model="infoForm.isAnnual" class="serve-radio-group">
                <el-radio label="Y">是</el-radio>
                <el-radio label="N">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="创建人" prop="createName">
              <el-input v-model="infoForm.createName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="创建时间" prop="createTime">
              <el-input v-model="infoForm.createTime" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="updateTime" label="更新时间">
              <el-input disabled :value="infoForm.updateTime"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item prop="updateName" label="更新人">
              <el-input disabled v-model="infoForm.updateName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="table-box detailForm" style="margin-top: 0px">
      <el-table :data="infoForm.items" highlight-current-row :show-header="true" :height="360" style="width: 100%"
        ref="detailForm" @current-change="currentChange">
        <el-table-column label="明细" align="center">
          <template slot="header">
            <div class="header-div">
              <span class="text">
                明细
                <!--  <span class="btn" @click="dialog = true">批量粘贴</span> -->
                <span class="btn add" @click="addDetail">新增</span>
                <span class="btn" @click="copyDetail">复制</span>
                <span class="btn" @click="deleteDetail">删除</span>
                <span class="btn" @click="clearDetail">清空</span>
              </span>
            </div>
          </template>
          <el-table-column v-for="col in detailData.columns" :prop="col.prop" :type="col.type" :label="col.label"
            :width="col.width" :align="col.align ? col.align : 'center'" :minWidth="col.minWidth || ''"
            :formatter="col.formatter" :key="col.prop" :disabled="true" class="required" />
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<script>
  //   {
  //   "createBy": "string",
  //   "createTime": "2021-08-05T08:15:31.634Z",
  //   "description": "string",
  //   "docEntry": "string",
  //   "docNo": "string",
  //   "docTitle": "工资标准",
  //   "fromDate": "string",
  //   "isAnnual": "string",
  // "month1": 0,
  //   "oid": "string",
  //   "remark": "string",
  //   "toDate": "string",
  //   "updateBy": "string",
  //   "updateTime": "2021-08-05T08:15:31.634Z",
  // "year1": 0
  //   "items": [
  //     {
  //       "annualAssessmentPercent": 0,
  //       "docEntry": "string",
  //       "evaluate360Percent": 0,
  //       "id": "string",
  //       "itemDescription": "string",
  //       "itemName": "string",
  //       "kpaPercent": 0,
  //       "kpiPercent": 0,
  //       "monthAssessmentPercent": 0,
  //       "serialNo": 0
  //     }
  //   ],
  // }
  import {
    getAssessmentDescriptionInfo,
    addAssessmentDescription,
    updateAssessmentDescription,
    getPostList,
  } from "@/api/hr/hrAssessmentDescriptionController";
  import { getEmployeeList as getEmployeeListByName } from "@/api/hr/hrEmployeeController";
  // import { getEmployeeList } from "@/api/hr/hrEmployeeController";
  // import * as selectApi from "@/api/hr/hrStandardCodeController";
  import detailData from "./AssessmentDescriptionAnnualDetailData.js";
  import { mapGetters } from "vuex";
  import { dateFormat } from "@/utils";

  export default {
    name: "AssessmentDescriptionAnnualInfo",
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
        detailData: detailData(this),
        //选项框select
        // selectData: {
        //   type: Object,
        //   defalut: () => ({
        //     salaryTypeList: { type: Array, default: () => [] }, //薪酬模式
        //     gradeList: { type: Array, default: () => [] }, // 职级
        //     salaryLevelList: { type: Array, default: () => [] }, //薪等
        //     salaryScaleList: { type: Array, default: () => [] }, //薪档
        //     postList: { type: Array, default: () => [] }, //岗位
        //   }),
        // },
        baseDetail: {
          itemName: "",//项目名称
          itemDescription: "",//项目说明
          kpiPercent: null,//kpi占比
          kpaPercent: null,//kpa占比
          monthAssessmentPercent: null,//月底考核平均分
          annualAssessmentPercent: null,//年终述职考核
          evaluate360Percent: null,//360度评价
          docNo: "",//单据号
          docTitle: "",//单据题头
          description: "",//说明
        },
        infoForm: {
          description: "",//说明
          docEntry: "", //单据号
          docNo: "", //单据号
          year1: null, //考核年度
          month1: null, //考核月份
          isAnnual: "N",//
          docTitle: "", //备注
          createBy: "", //创建人
          createName: "", //创建人
          createTime: "", //创建时间
          updateBy: "", //更新人
          updateName: "", //更新人
          updateTime: "", //更新时间
          remark: "string",
          fromDate: "", //
          toDate: "", //
          oid: "", //
          items: [], //
        },
        userByNames: [],
        userByNameLoading: false,
        infoType: this.optype,
        rules: {
          // year1: [{ required: true, message: "年度不能为空", trigger: "change" }],
        },
        detailFormRules: {
          //   assessmentMode: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入计算方式",
          //       trigger: "blur",
          //     },
          //     {
          //       max: 10,
          //       message: "计算方式最大输入长度为10字符",
          //       trigger: "blur",
          //     },
          //   ],
          //   assessmentType: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入类型",
          //       trigger: "blur",
          //     },
          //     {
          //       max: 10,
          //       message: "类型最大输入长度为10字符",
          //       trigger: "blur",
          //     },
          //   ],
          //   content: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入考核内容",
          //       trigger: "blur",
          //     },
          //     { max: 30, message: "考核内容最大输入长度为30字符", trigger: "blur" },
          //   ],
          //   dataSource: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入数据来源",
          //       trigger: "blur",
          //     },
          //     { max: 10, message: "数据来源最大输入长度为10字符", trigger: "blur" },
          //   ],
          //   description: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入项目界定",
          //       trigger: "blur",
          //     },
          //     { max: 10, message: "项目界定最大输入长度为10字符", trigger: "blur" },
          //   ],
          //   itemIndex: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入项目序号",
          //       trigger: "blur",
          //     },
          //     { max: 10, message: "项目序号最大输入长度为10字符", trigger: "blur" },
          //   ],
          //   itemName: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入项目名称",
          //       trigger: "blur",
          //     },
          //     { max: 10, message: "项目名称最大输入长度为10字符", trigger: "blur" },
          //   ],
          //   itemType: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入项目类型",
          //       trigger: "blur",
          //     },
          //     { max: 10, message: "项目类型最大输入长度为10字符", trigger: "blur" },
          //   ],
          //   score: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入得分",
          //       trigger: "blur",
          //     },
          //     { max: 10, message: "得分最大输入长度为10字符", trigger: "blur" },
          //   ],
          //   weight: [
          //     {
          //       validator: this.validateCommon,
          //       required: true,
          //       message: "请输入分值",
          //       trigger: "blur",
          //     },
          //     { max: 10, message: "分值最大输入长度为10字符", trigger: "blur" },
          //   ],
        },
        stepList: [],
      };
    },
    created() {
      this.infoForm.createTime = dateFormat(new Date(), "yyyy-MM-dd HH:mm:ss");
      this.infoForm.createBy = this.userInfo.userId;
      this.infoForm.createName = this.userInfo.realName;
      this.infoForm.updateTime = this.infoForm.createTime;
      this.infoForm.year1 = dateFormat(new Date(), "yyyy");
      this.infoForm.month1 = dateFormat(new Date(), "MM");
    },
    computed: {
      ...mapGetters(["userInfo"]),
      infoTitle() {
        return { Add: "新增", Update: "修改", View: "查阅", }[this.infoType] || "";
      },
    },
    mounted() {
      this.getData();
      // this.getSelectData();
    },
    methods: {
      // 修改、查阅时获取数据
      getData() {
        if (this.oid) {
          this.stepList = [];
          getAssessmentDescriptionInfo({ docEntry: this.oid }).then((res) => {
            if (res.data) {
              for (let key in this.infoForm) {
                this.infoForm[key] = res.data[key];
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
              if (valid) {
                if (this.infoType === "Add") {
                  // 初始化 更新时间
                  this.infoForm["updateTime"] = dateFormat(
                    new Date(),
                    "yyyy-MM-dd HH:mm:ss"
                  );
                  // 新增保存
                  addAssessmentDescription(this.infoForm).then((res) => {
                    if (res) {
                      this.$message({
                        type: "success",
                        message: "保存成功",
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
                  this.infoForm.updateBy = this.userInfo.userId;
                  this.infoForm.updateName = this.userInfo.realName;
                  // 修改/保存
                  updateAssessmentDescription(this.infoForm).then((res) => {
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
      // async findEmployeeByName(employeeName) {
      //   if (!employeeName) {
      //     this.userByNames = [];
      //     return;
      //   }
      //   this.userByNameLoading = true;
      //   const res = await getEmployeeListByName({ employeeName: employeeName });
      //   if (res.data && res.data.length) this.userByNames = res.data;
      //   this.userByNameLoading = false;
      // },
      // changeEmployeeName(val) {
      //   const result1 = this.userByNames.find(item => item.employeeName === val)
      //   if (val !== null) {
      //     this.infoForm.deptName = result1.deptName;
      //     this.infoForm.employeeName = result1.employeeName;
      //     this.infoForm.employeeId = result1.employeeId;
      //     this.infoForm.deptId = result1.deptId;
      //   } else {
      //     this.infoForm.deptName = null;
      //     this.infoForm.postType = null;
      //   }
      // },
      // 下拉框接口调用
      // async getSelectData() {
      //   const results = await Promise.all([
      //     selectApi.getStandardCode({ codeName: "salaryType" }),
      //     selectApi.getStandardCode({ codeName: "grade" }),
      //     selectApi.getStandardCode({ codeName: "salaryLevel" }),
      //     selectApi.getStandardCode({ codeName: "salaryScale" }),
      //     getPostList(),
      //   ]);

      //   this.selectData = {
      //     salaryTypeList: results[0].data,
      //     gradeList: results[1].data,
      //     salaryLevelList: results[2].data,
      //     salaryScaleList: results[3].data,
      //     postList: results[4].data,
      //   };
      // },
      addDetail() {
        if (!(this.infoType === "View")) {
          if (!this.infoForm.items) {
            this.infoForm.items = [];
          }
          if (this.validateDetail()) {
            let newDetail = Object.assign({}, this.baseDetail);
            this.infoForm.items.push(newDetail);
          }
        }
      },
      clearDetail() {
        // 清空表格
        if (!(this.infoType === "View")) {
          this.infoForm.items = [];
        }
      },
      deleteDetail() {
        // 删除明细
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            this.$message.info("请选择要删除的明细");
          } else {
            this.infoForm.items.splice(
              this.infoForm.items.indexOf(this.currentRowKey),
              1
            );
          }
          this.computeTotal();
        }
      },
      copyDetail() {
        // 复制
        if (!(this.infoType === "View")) {
          if (
            !this.currentRowKey ||
            Object.keys(this.currentRowKey).length === 0
          ) {
            this.$message.info("请选择要复制的明细");
          } else {
            if (this.validateDetail()) {
              let obj = Object.assign({}, this.currentRowKey);
              obj.id = null;
              this.infoForm.items.push(obj);
            }
          }
        }
      },
      validateCommon(rule, value, callback) {
        if (!value || value === "") {
          callback(new Error(rule.message || "错误"));
        }
        callback();
      },
      validateDetail() {
        if (this.infoForm.items && this.infoForm.items.length > 0) {
          for (let item of this.infoForm.items) {
            let ruleKeys = Object.keys(this.detailFormRules);
            for (let fielditem of ruleKeys) {
              if (!item[fielditem] || item[fielditem] === "") {
                this.$message.error(this.detailFormRules[fielditem][0].message);
                return false;
              }
            }
          }
        }
        return true;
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
  ::v-deep {
    .el-step__description.is-finish {
      padding-right: 2% !important;
    }
  }

  .formBox-title {
    justify-content: space-between;
    display: flex;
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

  .table-box {
    .header-div {
      width: 100%;
      text-align: center;

      .text {
        color: black;
        padding-left: 300px;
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
  .detailForm {

    /* .el-table_header {
      thead {
        &.cell {
          &:before {
            content: "*";
            color: red;
            margin-right: 6px;
          }
        } 
      }
    } */
    thead {
      tr:nth-child(1) {
        th:nth-child(1) {
          background-color: #e6e6e6;

          .cell {}
        }
      }

      tr:nth-child(2) {

        /* th:nth-child(1) { */
        th {
          .cell:before {
            content: "*";
            color: #f56c6c;
            margin-right: 4px;
          }
        }

        th:nth-child(10) {
          color: #b4202b;
        }
      }
    }
  }
</style>